import { Redirect, useLocalSearchParams } from 'expo-router';
import { useEffect } from 'react';

import { lessonScreens } from '@/lessons';
import { DoneScreen } from '@/lessons/common';
import { lessonUrl, makeCtx, MODULE_URL } from '@/lessons/engine';
import { LESSONS, LessonId, useStore } from '@/store';

// One route for every lesson screen: /lesson/<id>/<watch|do|show|feel|done>?step=<n>
export default function LessonRoute() {
  const params = useLocalSearchParams<{ id: string; beat: string; step?: string }>();
  const id = params.id as LessonId;
  const step = Number(params.step ?? 0) || 0;
  const valid = (LESSONS as readonly string[]).includes(id);
  const list = valid ? lessonScreens(id) : [];
  const index = list.findIndex((d) => d.beat === params.beat && d.step === step);

  const reach = useStore((st) => st.reach);
  const setLastScreen = useStore((st) => st.setLastScreen);

  // Save where she is after every step, so a half-finished lesson resumes here.
  useEffect(() => {
    if (index < 0) return;
    const cur = list[index];
    reach(id, ['watch', 'do', 'show', 'feel'].indexOf(cur.beat), cur.step);
    setLastScreen(lessonUrl(id, cur.beat, cur.step) as string);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, index]);

  if (!valid) return <Redirect href={MODULE_URL} />;
  if (params.beat === 'done') return <DoneScreen id={id} />;
  if (index < 0) return <Redirect href={lessonUrl(id, 'watch')} />;

  const { Comp } = list[index];
  return <Comp key={`${id}-${index}`} {...makeCtx(id, list, index)} />;
}
