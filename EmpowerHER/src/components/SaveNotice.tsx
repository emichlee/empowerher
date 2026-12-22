import { Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useSaving } from '@/saving';
import { s } from '@/strings';
import { colors, fonts, shadow } from '@/theme';

import { PrimaryButton } from './Buttons';
import { Icon } from './Icon';
import { ListenButton } from './ListenButton';

/** Shown over any screen when her last step could not be saved (for example, no more space). Never blocks the screen. */
export function SaveNotice() {
  const show = useSaving((st) => st.failed && !st.hidden);
  const insets = useSafeAreaInsets();
  if (!show) return null;
  return (
    <View
      accessibilityLiveRegion="polite"
      style={[{ position: 'absolute', left: 16, right: 16, top: insets.top + 12, gap: 12, padding: 16, borderRadius: 24, backgroundColor: colors.white, borderWidth: 2, borderColor: colors.accent }, shadow.card]}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
        <Icon name="help" size={24} color={colors.plum} />
        <Text accessibilityRole="header" style={{ flex: 1, fontFamily: fonts[900], fontSize: 18, lineHeight: 23, color: colors.plum }}>
          {s.saving.title}
        </Text>
        <ListenButton flat label={`${s.common.listen}: ${s.saving.title}`} />
      </View>
      <Text style={{ fontFamily: fonts[700], fontSize: 16, lineHeight: 22, color: colors.ink }}>{s.saving.text}</Text>
      <PrimaryButton label={s.saving.ok} icon="check" grow={false} onPress={() => useSaving.setState({ hidden: true })} />
    </View>
  );
}
