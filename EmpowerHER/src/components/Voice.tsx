import {
  AudioPlayer,
  RecordingPresets,
  requestRecordingPermissionsAsync,
  setAudioModeAsync,
  useAudioPlayer,
  useAudioPlayerStatus,
  useAudioRecorder,
  useAudioRecorderState,
} from 'expo-audio';
import { ReactNode, useCallback, useEffect, useRef, useState } from 'react';
import { Platform, Pressable, Text, View } from 'react-native';

import { keepMedia, removeMedia } from '@/files';
import { s } from '@/strings';
import { colors, fonts, shadow } from '@/theme';

import { PrivateNote } from './Bits';
import { PrimaryButton, SecondaryButton, tap, TextButton } from './Buttons';
import { Icon } from './Icon';
import { RecordButton } from './RecordButton';
import { Sheet } from './Sheet';

// A recording she can make, play back, delete or keep. Nothing is sent anywhere.

const BARS = 22;
// Resting pattern from the prototype, used for a kept recording (levels aren't saved).
const PATTERN = [10, 18, 28, 16, 34, 22, 12, 26, 38, 20, 14, 30, 24, 12, 18, 30, 16, 26, 12, 20, 10, 16];

export const fmt = (sec: number) => `${Math.floor(sec / 60)}:${String(Math.floor(sec % 60)).padStart(2, '0')}`;

export type Voice = ReturnType<typeof useVoice>;

// The recording playing now. Only one plays at a time, so her notes never talk over each other.
let sounding: AudioPlayer | null = null;

function hush() {
  try {
    sounding?.pause();
  } catch {
    // Its screen has closed and the player is gone: nothing to stop.
  }
  sounding = null;
}

/** Play out loud. An iPhone on silent mutes recordings unless the app asks for sound first. */
async function playAloud(player: AudioPlayer) {
  if (sounding !== player) hush();
  sounding = player;
  if (Platform.OS !== 'web') await setAudioModeAsync({ allowsRecording: false, playsInSilentMode: true }).catch(() => {});
  // She may have started another recording (or left) while the phone was getting ready.
  if (sounding === player) player.play();
}

/**
 * @param maxSec recording stops by itself after this many seconds
 * @param saved a recording she already kept (shown ready to play)
 */
export function useVoice(maxSec: number, saved?: string) {
  const recorder = useAudioRecorder({ ...RecordingPresets.HIGH_QUALITY, isMeteringEnabled: true });
  const rec = useAudioRecorderState(recorder, 100);
  const player = useAudioPlayer(null);
  const play = useAudioPlayerStatus(player);
  const [uri, setUri] = useState<string | null>(saved ?? null);
  const [levels, setLevels] = useState<number[]>([]);
  const [error, setError] = useState<'perm' | 'fail' | 'full' | null>(null);
  const [busy, setBusy] = useState(false);
  const stopping = useRef(false);

  // Load the current take into the player.
  useEffect(() => {
    if (uri) player.replace({ uri });
  }, [uri, player]);

  // Collect loudness while recording, for the waveform.
  useEffect(() => {
    if (!rec.isRecording || rec.metering === undefined) return;
    const h = Math.max(8, Math.min(40, ((rec.metering + 60) / 60) * 40));
    // Syncing from the recorder (an outside system), so setting state here is intended.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLevels((l) => [...l.slice(-(BARS - 1)), h]);
  }, [rec.durationMillis, rec.isRecording, rec.metering]);

  const stop = useCallback(async () => {
    if (stopping.current) return;
    stopping.current = true;
    try {
      await recorder.stop();
      await setAudioModeAsync({ allowsRecording: false, playsInSilentMode: true });
      if (recorder.uri) setUri(recorder.uri);
    } catch {
      setError('fail');
    } finally {
      stopping.current = false;
    }
  }, [recorder]);

  // Stop by itself at the time limit.
  useEffect(() => {
    // stop() only sets state after the recorder has stopped.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (rec.isRecording && rec.durationMillis >= maxSec * 1000) stop();
  }, [rec.isRecording, rec.durationMillis, maxSec, stop]);

  const start = useCallback(async () => {
    setError(null);
    setBusy(true);
    try {
      const perm = await requestRecordingPermissionsAsync();
      if (!perm.granted) {
        setError('perm');
        return;
      }
      hush();
      await setAudioModeAsync({ allowsRecording: true, playsInSilentMode: true });
      await recorder.prepareToRecordAsync();
      recorder.record();
      setLevels([]);
      setUri(null);
    } catch {
      setError('fail');
    } finally {
      setBusy(false);
    }
  }, [recorder]);

  const togglePlay = useCallback(() => {
    if (!uri) return;
    if (play.playing) {
      player.pause();
    } else {
      if (play.duration > 0 && play.currentTime >= play.duration - 0.1) player.seekTo(0);
      playAloud(player);
    }
  }, [uri, play.playing, play.currentTime, play.duration, player]);

  /** Copy the take into the app's own folder. null: there is no space, and she is told on the screen. */
  const keep = useCallback(async () => {
    if (!uri) return null;
    setError(null);
    const kept = await keepMedia(uri, 'audio');
    if (!kept) setError('full');
    return kept;
  }, [uri]);

  const clear = useCallback(() => {
    if (play.playing) player.pause();
    setError(null);
    setUri(null);
    setLevels([]);
  }, [player, play.playing]);

  return {
    uri,
    recording: rec.isRecording,
    seconds: rec.durationMillis / 1000,
    levels,
    playing: play.playing,
    position: play.currentTime,
    duration: play.duration,
    error,
    busy,
    maxSec,
    start,
    stop,
    togglePlay,
    keep,
    clear,
  };
}

function Wave({ heights, split, on, off, width, gap }: { heights: number[]; split: number; on: string; off: string; width: number; gap: number }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap, height: 40 }} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      {heights.map((h, i) => (
        <View key={i} style={{ width, height: h, borderRadius: width / 2, backgroundColor: i < split ? on : off }} />
      ))}
    </View>
  );
}

function VoiceError({ error }: { error: 'perm' | 'fail' | 'full' }) {
  return (
    <Text accessibilityLiveRegion="polite" style={{ fontFamily: fonts[800], fontSize: 14, lineHeight: 20, color: colors.coralText, textAlign: 'center' }}>
      {error === 'full' ? s.saving.noRoom : error === 'perm' ? s.recorder.needMic : s.recorder.cantRecord}
    </Text>
  );
}

/** The record area: waveform, timer, big button. After recording: a play bar and a smaller button. */
export function RecordPanel({ v, privateText = s.recorder.privateHear }: { v: Voice; privateText?: string }) {
  const hasTake = !!v.uri && !v.recording;

  if (hasTake) {
    const dur = v.duration || 0;
    const shown = dur > 0 ? Math.max(0, Math.round((v.position / dur) * PATTERN.length)) : 0;
    const bars = PATTERN.slice(0, 18).map((h) => Math.round(h * 0.8));
    return (
      <View style={{ gap: 18 }}>
        <View
          style={[
            { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 10, paddingLeft: 10, paddingRight: 12, borderRadius: 999, backgroundColor: colors.white },
            shadow.card,
          ]}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={v.playing ? s.record.pause : s.record.play}
            onPress={() => {
              tap();
              v.togglePlay();
            }}
            style={{ width: 44, height: 44, borderRadius: 22, backgroundColor: colors.plum, alignItems: 'center', justifyContent: 'center' }}>
            <Icon name={v.playing ? 'pause' : 'play'} size={20} color={colors.white} strokeWidth={v.playing ? 3 : 2.2} />
          </Pressable>
          <View style={{ flex: 1, overflow: 'hidden' }}>
            <Wave heights={bars} split={Math.round((shown / PATTERN.length) * bars.length)} on={colors.plum} off="#D9C3E0" width={4} gap={3} />
          </View>
          <Text style={{ fontFamily: fonts[800], fontSize: 14, color: colors.muted }}>{fmt(v.playing ? v.position : dur)}</Text>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={s.common.delete}
            onPress={() => {
              tap();
              v.clear();
            }}
            style={{ width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' }}>
            <Icon name="trash" size={20} color={colors.muted} />
          </Pressable>
        </View>
        {v.error && <VoiceError error={v.error} />}
        <View style={{ alignItems: 'center', gap: 8 }}>
          <RecordButton recording={false} size={96} onPress={v.start} />
          <Text style={{ fontFamily: fonts[800], fontSize: 14, color: colors.muted }}>{s.recorder.tapToRecordAgain}</Text>
        </View>
        <PrivateNote text={privateText} />
      </View>
    );
  }

  const live = v.levels.length ? [...Array(Math.max(0, BARS - v.levels.length)).fill(8), ...v.levels] : PATTERN;
  return (
    <View style={{ alignItems: 'center', gap: 16, paddingTop: 6 }}>
      <Wave heights={live} split={v.recording ? BARS : 0} on={colors.coral} off="#E8C3CF" width={5} gap={3} />
      <Text style={{ fontFamily: fonts[900], fontSize: 22, color: colors.ink }}>
        {fmt(v.seconds)} <Text style={{ fontSize: 16, color: colors.muted }}>/ {fmt(v.maxSec)}</Text>
      </Text>
      <RecordButton recording={v.recording} onPress={v.recording ? v.stop : v.start} />
      <Text style={{ fontFamily: fonts[800], fontSize: 15, color: colors.muted }}>{v.recording ? s.recorder.tapToStop : s.recorder.tapToRecord}</Text>
      {v.error && <VoiceError error={v.error} />}
      <PrivateNote text={privateText} />
    </View>
  );
}

/**
 * A sheet to record something short, then keep or delete it.
 * onKeep gets the kept file (copied into the app's own folder); the old one is removed.
 */
export function VoiceSheet({
  title,
  sub,
  saved,
  maxSec = 30,
  onClose,
  onKeep,
  onDelete,
  children,
  ready = true,
}: {
  title: string;
  sub?: string;
  saved?: string;
  maxSec?: number;
  onClose: () => void;
  onKeep: (kept: string) => void;
  onDelete?: () => void;
  /** Shown above the recorder, e.g. a choice she makes first. */
  children?: ReactNode;
  /** false: the recorder waits until she has made that choice. */
  ready?: boolean;
}) {
  const v = useVoice(maxSec, saved);
  const keep = async () => {
    if (!v.uri || v.uri === saved) return onClose();
    const kept = await v.keep();
    if (!kept) return;
    removeMedia(saved);
    onKeep(kept);
  };
  return (
    <Sheet visible onClose={onClose} title={title} sub={sub}>
      {children}
      {ready && (
        <>
          <RecordPanel v={v} />
          <View style={{ flexDirection: 'row', gap: 10 }}>
            <SecondaryButton
              label={s.common.delete}
              icon="trash"
              disabled={!v.uri || v.recording}
              onPress={() => {
                v.clear();
                if (saved) {
                  removeMedia(saved);
                  onDelete?.();
                }
              }}
            />
            <PrimaryButton label={s.common.keep} icon="check" disabled={!v.uri || v.recording} onPress={keep} />
          </View>
        </>
      )}
      <TextButton label={s.common.skip} onPress={onClose} />
    </Sheet>
  );
}

/** Play a kept recording (My Kit). Read-only: no record or delete. */
export function PlayBar({ uri, label }: { uri: string; label?: string }) {
  const player = useAudioPlayer({ uri });
  const st = useAudioPlayerStatus(player);
  const dur = st.duration || 0;
  const bars = PATTERN.slice(0, 18).map((h) => Math.round(h * 0.7));
  const split = dur > 0 ? Math.round((st.currentTime / dur) * bars.length) : 0;
  const toggle = () => {
    tap();
    if (st.playing) return player.pause();
    if (dur > 0 && st.currentTime >= dur - 0.1) player.seekTo(0);
    playAloud(player);
  };
  return (
    <View
      style={[
        { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 8, paddingLeft: 8, paddingRight: 14, borderRadius: 999, backgroundColor: colors.bg },
      ]}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${st.playing ? s.record.pause : s.record.play}${label ? `. ${label}` : ''}`}
        onPress={toggle}
        style={{ width: 44, height: 44, borderRadius: 22, backgroundColor: colors.plum, alignItems: 'center', justifyContent: 'center' }}>
        <Icon name={st.playing ? 'pause' : 'play'} size={20} color={colors.white} strokeWidth={st.playing ? 3 : 2.2} />
      </Pressable>
      <View style={{ flex: 1, overflow: 'hidden' }}>
        <Wave heights={bars} split={split} on={colors.plum} off="#D9C3E0" width={4} gap={3} />
      </View>
      <Text style={{ fontFamily: fonts[800], fontSize: 14, color: colors.muted }}>{fmt(st.playing ? st.currentTime : dur)}</Text>
    </View>
  );
}
