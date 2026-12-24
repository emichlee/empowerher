import { Redirect, useLocalSearchParams } from 'expo-router';
import { useEffect } from 'react';

import { lessonScreens } from '@/lessons';
import { DoneScreen } from '@/lessons/common';
import { lessonUrl, makeCtx, moduleUrl } from '@/lessons/engine';
import { lessonOpened } from '@/online';
import { isUnlocked, LESSONS, LessonId, moduleOf, useStore } from '@/store';

// One route for every lesson screen: /lesson/<id>/<watch|do|show|feel|done>?step=<n>
export default function LessonRoute() {
  const params = useLocalSearchParams<{ id: string; beat: string; step?: string }>();
  const id = params.id as LessonId;
  const step = Number(params.step ?? 0) || 0;
  const valid = (LESSONS as readonly string[]).includes(id);
  const launch = useStore((st) => st.answers.launch);
  const path = useStore((st) => st.answers.path);
  const list = valid ? lessonScreens(id, { launch, path }) : [];
  const index = list.findIndex((d) => d.beat === params.beat && d.step === step);

  const reach = useStore((st) => st.reach);
  const setLastScreen = useStore((st) => st.setLastScreen);
  // The same rule as the padlocks on the module page: 4.3 also waits for the launch to end (not when she is learning for now).
  const open = useStore((st) => valid && isUnlocked(st.lessons, id, st.answers));

  // Save where she is after every step, so a half-finished lesson resumes here.
  useEffect(() => {
    if (index < 0 || !open) return;
    const cur = list[index];
    lessonOpened(id);
    reach(id, ['watch', 'do', 'show', 'feel'].indexOf(cur.beat), cur.step);
    setLastScreen(lessonUrl(id, cur.beat, cur.step) as string);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, index, open]);

  if (!valid) return <Redirect href="/home" />;
  if (!open) return <Redirect href={moduleUrl(moduleOf(id))} />;
  if (params.beat === 'done') return <DoneScreen id={id} />;
  // Unknown step, or a lesson with no Watch (4.3): start at its first screen.
  if (index < 0) return <Redirect href={lessonUrl(id, list[0].beat, list[0].step)} />;

  const { Comp } = list[index];
  return <Comp key={`${id}-${index}`} {...makeCtx(id, list, index)} />;
}
