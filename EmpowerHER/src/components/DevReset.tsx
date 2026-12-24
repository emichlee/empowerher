import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import { Pressable, Text } from 'react-native';

import { useOnline } from '@/online/store';
import { useStore } from '@/store';

// TEMPORARY, for testing only: wipes all saved app data (AsyncStorage.clear()) and starts again.
// Shown only in development (__DEV__), never in a real build. Remove before release.
export function DevReset() {
  if (!__DEV__) return null;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Dev: clear storage"
      onPress={async () => {
        useStore.getState().deleteAll(); // reset what's in memory (and recordings)
        useOnline.getState().reset();
        await AsyncStorage.clear(); // then wipe storage
        if (router.canDismiss()) router.dismissAll();
        router.replace('/');
      }}
      style={{ alignSelf: 'center', minHeight: 44, paddingHorizontal: 16, justifyContent: 'center', borderRadius: 999, borderWidth: 2, borderStyle: 'dashed', borderColor: '#C2452D' }}>
      <Text style={{ fontFamily: 'Nunito_800ExtraBold', fontSize: 13, color: '#C2452D' }}>DEV: clear storage</Text>
    </Pressable>
  );
}
