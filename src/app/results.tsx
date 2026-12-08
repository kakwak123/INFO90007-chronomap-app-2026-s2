import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { View } from 'react-native';

import { Avatar, Bar, Btn, H, Label, ModelStage, Rows, Screen, Stat, Txt } from '@/ui/kit';
import { SCORES } from '@/ui/mock';
import { C } from '@/ui/theme';

export default function Results() {
  return (
    <Screen
      back={false}
      title="Your ChronoMap is ready"
      footer={
        <>
          <Btn label="Share this model" icon="share-outline" onPress={() => router.push('/share')} />
          <View style={{ flexDirection: 'row', gap: 8 }}>
            <Btn label="Open interactive model" variant="secondary" style={{ flex: 1 }} onPress={() => router.push('/landmark')} />
            <Btn label="Done" variant="ghost" onPress={() => router.replace('/home')} />
          </View>
        </>
      }>
      {/* The model is the reason the session happened, so it gets the most room on the screen. */}
      <ModelStage height={300} bleed>
        <H style={{ color: C.onInk }}>Royal Melbourne Hospital</H>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 4 }}>
          <Txt style={{ color: 'rgba(255,255,255,0.78)', fontSize: 14, flex: 1 }}>Golden hour</Txt>
          <Ionicons name="sync-outline" size={14} color="rgba(255,255,255,0.78)" />
          <Txt style={{ color: 'rgba(255,255,255,0.78)', fontSize: 13 }}>Drag to rotate</Txt>
        </View>
      </ModelStage>

      <View style={{ flexDirection: 'row', gap: 10, marginTop: 4 }}>
        <Stat value="128" label="photos" />
        <Stat value="4" label="people" />
        <Stat value="5:00" label="window" />
      </View>

      {/* Ties the session back to the archive - the reason to come back. */}
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
        <Ionicons name="partly-sunny-outline" size={18} color={C.success} />
        <Txt style={{ color: C.text, fontSize: 14, lineHeight: 20, flex: 1 }}>Golden hour added - this landmark now has 2 of 6 conditions.</Txt>
      </View>

      <Label>Contribution scores</Label>
      <Rows>
        {SCORES.map((m) => (
          <View key={m.handle} style={{ gap: 8 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
              <Avatar initial={m.initial} size={30} tone={m.host ? 'amber' : 'filled'} />
              <View style={{ flex: 1, gap: 1 }}>
                <Txt style={{ color: C.text, fontWeight: '700', fontSize: 15 }}>{m.handle}</Txt>
                <Txt style={{ color: C.textDim, fontSize: 13 }}>
                  {m.photos} photos · {m.badge}
                </Txt>
              </View>
              <Txt style={{ color: C.text, fontWeight: '800', fontSize: 22, letterSpacing: -0.4 }}>{m.score}</Txt>
            </View>
            <Bar pct={m.score / 100} />
          </View>
        ))}
      </Rows>

      <Txt style={{ color: C.textDim, fontSize: 13, lineHeight: 18 }}>
        Score weights how much new surface your photos added, not how many you took.
      </Txt>
    </Screen>
  );
}
