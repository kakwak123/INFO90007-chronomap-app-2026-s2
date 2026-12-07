import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { View } from 'react-native';

import { Bar, Btn, H, Note, P, Rows, Screen, Txt } from '@/ui/kit';
import { C } from '@/ui/theme';

const STEPS = [
  { label: 'Uploaded 128 photos from 4 people', done: true },
  { label: 'Quality and overlap checks', done: true },
  { label: 'Blurring faces and licence plates', done: true },
  { label: 'Reconstructing the 3D model', done: false },
  { label: 'Scoring each contribution', done: false },
];

const PCT = 0.62;
/** The first step that is not done is the one running now. */
const RUNNING = STEPS.findIndex((x) => !x.done);

export default function Processing() {
  return (
    <Screen
      back={false}
      title="Session complete"
      subtitle="Royal Melbourne Hospital"
      footer={<Btn label="Preview result" onPress={() => router.replace('/results')} />}>
      <View style={{ gap: 6, paddingTop: 8 }}>
        <H>Building your ChronoMap</H>
        <View style={{ flexDirection: 'row', alignItems: 'flex-end', gap: 10 }}>
          <Txt style={{ color: C.ink, fontSize: 64, lineHeight: 66, fontWeight: '800', letterSpacing: -2 }}>{Math.round(PCT * 100)}%</Txt>
          <P style={{ flex: 1, paddingBottom: 9 }}>You can close the app - we will notify you.</P>
        </View>
      </View>

      <Bar pct={PCT} />

      <Rows>
        {STEPS.map((s, k) => {
          const running = k === RUNNING;
          return (
            <View key={s.label} style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
              <Ionicons
                name={s.done ? 'checkmark-circle' : running ? 'sync-outline' : 'ellipse-outline'}
                size={20}
                color={s.done ? C.success : running ? C.ink : C.borderStrong}
              />
              <Txt style={{ color: s.done || running ? C.text : C.textDim, fontWeight: running ? '700' : '400', fontSize: 15, flex: 1 }}>{s.label}</Txt>
              {running ? <Txt style={{ color: C.textDim, fontSize: 13 }}>Now</Txt> : null}
            </View>
          );
        })}
      </Rows>

      <Note icon="shield-checkmark-outline" title="Privacy pass runs before reconstruction">
        Faces and plates are removed from the source photos, not just the final model. Photos centred on people are discarded
        entirely.
      </Note>
    </Screen>
  );
}
