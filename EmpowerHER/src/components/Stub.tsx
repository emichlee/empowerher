import { Href, router } from 'expo-router';

import { Screen } from './Screen';
import { Title } from './Bits';
import { SecondaryButton } from './Buttons';
import { TopBar } from './TopBar';

// Temporary screen used while routes are being built phase by phase. Not shown to learners.
export function Stub({ name, links = [] }: { name: string; links?: [string, Href][] }) {
  return (
    <Screen>
      <TopBar label={name} onBack={router.canGoBack() ? router.back : undefined} />
      <Title sub="This screen is built in a later phase.">{name}</Title>
      {links.map(([label, href]) => (
        <SecondaryButton key={label} label={label} onPress={() => router.push(href)} />
      ))}
    </Screen>
  );
}
