import { Redirect, router, useLocalSearchParams } from 'expo-router';
import { Image } from 'expo-image';
import { ComponentRef, ReactNode, useRef, useState } from 'react';
import { Text, View } from 'react-native';

import { Chip, Grid3, SecondaryButton, gridCell, Icon, IconCircle, PlayBar, PrivateNote, Screen, Title, TopBar } from '@/components';
import { GoalCardView } from '@/lessons/goals';
import { mixLabel, yesCount } from '@/lessons/ideas';
import { kitItem } from '@/lessons/kit';
import { skillInfo } from '@/lessons/skills';
import { SafetyCard } from '@/lessons/m2/l21';
import { Screenshot, ShopPreview } from '@/lessons/m2/l22';
import { PosterView, savePosterToGallery, SLOTS } from '@/lessons/m2/l23';
import { CaptionCard, captionText } from '@/lessons/m2/l24';
import { CopyButton } from '@/lessons/m2/ui';
import { BudgetCard } from '@/lessons/m3/l31';
import { PriceSheetCard } from '@/lessons/m3/l32';
import { SavingPlanCard } from '@/lessons/m3/l33';
import { SafeMoneyCard } from '@/lessons/m3/l34';
import { advertText, PlanCard, VideoPlayer } from '@/lessons/m4/l41';
import { ResultsCardView } from '@/lessons/m4/l43';
import { LearnedCard, LearnedVoices } from '@/lessons/m4/learn';
import { CertificateBlock } from '@/lessons/m4/l44';
import { AddProudSheet, capture, ProductCardView, ProudPhotoSheet, ProudWall, salesInfo, shareImage } from '@/lessons/m4/ui';
import { VisionPreview } from '@/lessons/vision';
import { s } from '@/strings';
import { Answers, ProudPhoto, useStore } from '@/store';
import { colors, fonts, shadow } from '@/theme';

// One saved item from My Kit, read-only. She changes it by doing the lesson again.
export default function KitItem() {
  const { item } = useLocalSearchParams<{ item: string }>();
  const answers = useStore((st) => st.answers);
  const k = kitItem(item);
  if (!k) return <Redirect href="/kit" />;

  return (
    <Screen>
      <TopBar label={s.home.nav.kit} onBack={() => (router.canGoBack() ? router.back() : router.replace('/kit'))} />
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
        <IconCircle icon={k.icon} tint={k.tint} size={52} iconSize={26} />
        <View style={{ flex: 1 }}>
          <Title sub={s.kit.from(k.lesson)}>{s.kit.items[k.id]}</Title>
        </View>
      </View>
      <Body id={k.id} a={answers} />
      <PrivateNote />
    </Screen>
  );
}

function Box({ children }: { children: ReactNode }) {
  return <View style={[{ gap: 12, padding: 16, borderRadius: 24, backgroundColor: colors.white }, shadow.card]}>{children}</View>;
}

const line = { fontFamily: fonts[800], fontSize: 16, lineHeight: 23, color: colors.ink } as const;
const muted = { fontFamily: fonts[700], fontSize: 14, lineHeight: 20, color: colors.muted } as const;

function Recording({ uri }: { uri?: string }) {
  return uri ? <PlayBar uri={uri} /> : <Text style={muted}>{s.kit.noRecording}</Text>;
}

function Body({ id, a }: { id: string; a: Answers }) {
  switch (id) {
    case 'map': {
      const cards = a.skills.filter((k) => !k.startsWith('voice:'));
      const voices = a.skills.filter((k) => k.startsWith('voice:'));
      return (
        <>
          <Grid3 count={cards.length}>
            {cards.map((key) => {
              const info = skillInfo(key);
              return (
                <View
                  key={key}
                  accessibilityLabel={info.name}
                  style={[gridCell, { height: 96, padding: 8, borderRadius: 22, alignItems: 'center', justifyContent: 'center', gap: 6, backgroundColor: colors.white }, shadow.card]}>
                  <Icon name={info.icon} size={28} color={colors.plum} />
                  <Text numberOfLines={2} style={{ fontFamily: fonts[800], fontSize: 13, lineHeight: 16, color: colors.ink, textAlign: 'center' }}>
                    {info.name}
                  </Text>
                </View>
              );
            })}
          </Grid3>
          {voices.map((key) => (
            <PlayBar key={key} uri={key.slice(6)} label={s.skills.voiceCard} />
          ))}
        </>
      );
    }
    case 'voice':
      return (
        <Box>
          {a.introRecording ? (
            <PlayBar uri={a.introRecording} />
          ) : (
            <>
              <Text style={muted}>{s.kit.pickedCard}</Text>
              {a.introCard && <Chip icon={skillInfo(a.introCard).icon} label={skillInfo(a.introCard).name} />}
            </>
          )}
        </Box>
      );
    case 'ask':
      return (
        <Box>
          <Text style={muted}>{s.thisWeek.askSub}</Text>
          <Recording uri={a.askRecording} />
        </Box>
      );
    case 'pitch':
      return (
        <Box>
          <Recording uri={a.pitchRecording} />
        </Box>
      );
    case 'ideas':
      return (
        <View style={{ gap: 10 }}>
          {[...a.ideas]
            .sort((x, y) => Number(y.id === a.favouriteIdea) - Number(x.id === a.favouriteIdea))
            .map((idea) => {
              const fav = idea.id === a.favouriteIdea;
              return (
                <View
                  key={idea.id}
                  style={[
                    { gap: 6, padding: 16, borderRadius: 24, backgroundColor: colors.white },
                    shadow.card,
                    fav && { outlineWidth: 3, outlineStyle: 'solid', outlineColor: colors.plum },
                  ]}>
                  {fav && (
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                      <Icon name="star" size={16} color={colors.coralText} />
                      <Text style={{ fontFamily: fonts[900], fontSize: 13, color: colors.coralText }}>{s.kit.favourite}</Text>
                    </View>
                  )}
                  <Text style={{ fontFamily: fonts[900], fontSize: 18, lineHeight: 23, color: colors.plum }}>{idea.name}</Text>
                  <Text style={muted}>{mixLabel(idea.mix)}</Text>
                  {idea.check.some((c) => c !== null) && (
                    <Text style={{ fontFamily: fonts[800], fontSize: 13, color: colors.success }}>{s.ideas.yesCount(yesCount(idea))}</Text>
                  )}
                  {idea.nameRecording && <PlayBar uri={idea.nameRecording} />}
                </View>
              );
            })}
        </View>
      );
    case 'board':
      return (
        <Box>
          <VisionPreview />
        </Box>
      );
    case 'goals':
      return <GoalCardView showVision={false} />;
    case 'practice':
      return (
        <View style={{ gap: 10 }}>
          {[...a.practice]
            .sort((x, y) => y.at - x.at)
            .map((run) => {
              const script = s.practice.scripts[run.kind ?? 'food'][run.situation];
              return (
                <Box key={run.at}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                    <Icon name={run.mode === 'say' ? 'mic' : 'chat'} size={18} color={colors.plum} />
                    <Text style={[line, { flex: 1 }]}>{s.kit.practiceRun(s.practice.situations[run.situation], s.practice.levels[run.level])}</Text>
                  </View>
                  {run.mode === 'say' ? (
                    <Recording uri={run.recording} />
                  ) : (
                    (run.picks ?? []).map((p, i) => (
                      <Text key={i} style={muted}>
                        {script?.turns[i]?.replies[p]?.text}
                      </Text>
                    ))
                  )}
                </Box>
              );
            })}
        </View>
      );
    case 'safety':
      return <SafetyCard />;
    case 'shop':
      return (
        <>
          <ShopPreview a={a} />
          {a.shop.screenshot && <Screenshot uri={a.shop.screenshot} title={s.m2.myScreenshot} />}
        </>
      );
    case 'photos':
      return (
        <Grid3 count={SLOTS.filter((k) => a.photos[k]).length}>
          {SLOTS.filter((k) => a.photos[k]).map((k) => (
            <View key={k} accessibilityLabel={s.m2.take3.slots[k]} style={[gridCell, { gap: 6, alignItems: 'center' }]}>
              <Image source={{ uri: a.photos[k] }} style={{ width: '100%', aspectRatio: 1, borderRadius: 18 }} contentFit="cover" />
              <Text style={{ fontFamily: fonts[800], fontSize: 13, color: colors.ink }}>{s.m2.take3.slots[k]}</Text>
            </View>
          ))}
        </Grid3>
      );
    case 'poster':
      return <PosterKit a={a} />;
    case 'caption':
      return (
        <>
          <CaptionCard a={a} />
          <CopyButton text={captionText(a)} label={s.m2.caption.copy} big />
          {a.postScreenshot && <Screenshot uri={a.postScreenshot} title={s.m2.myScreenshot} />}
        </>
      );
    case 'budget':
      return <BudgetCard a={a} />;
    case 'priceSheet':
      return <PriceSheetCard ps={a.priceSheet} />;
    case 'saving':
      return <SavingPlanCard />;
    case 'safeMoney':
      return <SafeMoneyCard />;
    // Module 4
    case 'productCard':
      return (
        <>
          <ShareCard label={s.m4.card.share} file="product-card.png">
            <ProductCardView info={salesInfo(a)} />
          </ShareCard>
          {a.path !== 'learn' && a.productCard.voice && <PlayBar uri={a.productCard.voice} label={s.m4.card.sayTitle} />}
        </>
      );
    case 'planCard':
      return <PlanCard a={a} info={salesInfo(a)} />;
    case 'advert':
      return (
        <>
          {a.advert.mode === 'video' && a.advert.video && <VideoPlayer uri={a.advert.video} />}
          {a.advert.mode === 'voice' && a.advert.recording && <PlayBar uri={a.advert.recording} />}
          <Box>
            <Text style={muted}>{s.m4.record.words}</Text>
            <Text style={line}>{advertText(a)}</Text>
          </Box>
          <CopyButton text={advertText(a)} label={s.m4.record.copy} big />
        </>
      );
    case 'results':
      return (
        <ShareCard label={s.m4.resultsCard.share} file="my-results.png">
          <ResultsCardView a={a} />
        </ShareCard>
      );
    case 'learned':
      return (
        <>
          <ShareCard label={s.m4.learn.card.share} file="what-i-learned.png">
            <LearnedCard a={a} />
          </ShareCard>
          <LearnedVoices a={a} />
        </>
      );
    case 'proudWall':
      return <ProudKit photos={a.proud} />;
    case 'certificate':
      return <CertificateBlock />;
    default:
      return null;
  }
}

/** Her poster, and a button to put the picture in the phone's gallery (when the app could make one). */
function PosterKit({ a }: { a: Answers }) {
  const [msg, setMsg] = useState<string | null>(null);
  const image = a.poster.image;
  return (
    <View style={{ alignItems: 'center', gap: 12 }}>
      <PosterView a={a} width={260} />
      {image && (
        <SecondaryButton
          label={s.m2.poster.saveGallery}
          icon="download"
          onPress={async () => {
            const r = await savePosterToGallery(image);
            setMsg(r === 'saved' ? s.m2.poster.savedGallery : r === 'web' ? s.m2.poster.cantSaveWeb : r === 'shared' ? null : s.m2.poster.shared);
          }}
        />
      )}
      {msg && <Text style={muted}>{msg}</Text>}
    </View>
  );
}

/** A Module 4 card she can share as a picture, through the phone's own share button. */
function ShareCard({ children, label, file }: { children: ReactNode; label: string; file: string }) {
  const ref = useRef<ComponentRef<typeof View>>(null);
  const [msg, setMsg] = useState<string | null>(null);
  return (
    <>
      <View ref={ref} collapsable={false}>
        {children}
      </View>
      <SecondaryButton
        label={label}
        icon="share"
        onPress={async () => {
          setMsg(null);
          const image = await capture(ref);
          if (!image || !(await shareImage(image, file))) setMsg(s.m4.card.cantShare);
        }}
      />
      {msg && <Text style={muted}>{msg}</Text>}
    </>
  );
}

/** Her proud wall, with a button to add a photo. */
function ProudKit({ photos }: { photos: ProudPhoto[] }) {
  const [adding, setAdding] = useState(false);
  const [open, setOpen] = useState<ProudPhoto | null>(null);
  return (
    <>
      {photos.length === 0 && <Text style={muted}>{s.m4.proud.empty}</Text>}
      <ProudWall photos={photos} onAdd={() => setAdding(true)} onOpen={setOpen} />
      <AddProudSheet visible={adding} onClose={() => setAdding(false)} />
      <ProudPhotoSheet photo={open} onClose={() => setOpen(null)} />
    </>
  );
}
