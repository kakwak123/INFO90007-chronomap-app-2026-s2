import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { View } from 'react-native';

import { Bar, Btn, Label, ModelStage, P, Pill, Rows, Screen, Txt } from '@/ui/kit';
import { CONDITIONS } from '@/ui/mock';
import { C } from '@/ui/theme';

/**
 * The archive view - what makes the "Chrono" in ChronoMap do any work.
 *
 * It is also the structural reason the task needs a crowd: each condition requires its own
 * synchronised, co-located session, so no single group can ever finish a landmark alone.
 */
export default function Landmark() {
  const done = CONDITIONS.filter((c) => c.done).length;
  const total = 6;

  return (
    <Screen
      title="Royal Melbourne Hospital"
      subtitle="Parkville · 3 captures"
      footer={
        <>
          <Btn label="Request a rain capture" onPress={() => router.push('/request-detail')} />
          <Btn label="Compare the two models" variant="secondary" />
        </>
      }>
      <ModelStage height={240} bleed>
        <Txt style={{ color: 'rgba(255,255,255,0.78)', fontSize: 13 }}>Latest model · golden hour, Oct 2026</Txt>
      </ModelStage>

      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
        <Label>Archive completeness</Label>
        <View style={{ flex: 1 }} />
        <Pill text={`${done} of ${total}`} tone="accent" />
      </View>
      <Bar pct={done / total} color={C.amber} />
      <P style={{ fontSize: 13 }}>
        A place is never “done”. Each condition needs its own synchronised session - which is why no single group can finish a
        landmark alone.
      </P>

      <Label>Conditions</Label>
      <Rows>
      {CONDITIONS.map((c) => (
        <View key={c.name} style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
          <Ionicons name={c.icon} size={20} color={c.done ? C.success : C.amberInk} />
          <View style={{ flex: 1, gap: 1 }}>
            <Txt style={{ color: C.text, fontWeight: '700', fontSize: 15 }}>{c.name}</Txt>
            <Txt style={{ color: C.textDim, fontSize: 12 }}>{c.detail}</Txt>
          </View>
          <Pill text={c.done ? '✓' : 'Open'} tone={c.done ? 'good' : 'accent'} />
        </View>
      ))}
      </Rows>
    </Screen>
  );
}
