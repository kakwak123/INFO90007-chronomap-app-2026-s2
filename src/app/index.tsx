import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { Btn, H, P, Screen, Txt } from '@/ui/kit';
import { C } from '@/ui/theme';

const STEPS = [
  {
    icon: 'people-outline',
    title: 'Gather at a landmark',
    body: 'Join people who are already at the same place - usually strangers. Find a live session nearby, scan the on-site QR code, or enter a four-letter code.',
  },
  {
    icon: 'navigate-outline',
    title: 'Take a station',
    body: 'The host reads a live coverage radar and posts each person to a side nobody has. You get told where to stand, so four phones behave like one camera rig.',
  },
  {
    icon: 'camera-outline',
    title: 'Capture in one window',
    body: 'Gathering is untimed. Once enough people are on site the host starts a five minute window, so every photo lands in near-identical light.',
  },
  {
    icon: 'cube-outline',
    title: 'Keep your souvenir',
    body: 'Photos become a 3D model. Every contributor is credited - and the landmark stays open, because it is not finished until every season and light is captured.',
  },
] as const;

export default function Welcome() {
  const [i, setI] = useState(0);
  const step = STEPS[i];
  const last = i === STEPS.length - 1;
  return (
    <Screen
      back={false}
      scroll={false}
      right={<Btn label="Skip" variant="ghost" small onPress={() => router.replace('/home')} />}
      footer={<Btn label={last ? 'Get started' : 'Next'} onPress={() => (last ? router.replace('/home') : setI(i + 1))} />}>
      {/* Four steps in order, so the progress is a ruled track rather than carousel dots. */}
      <View style={{ flexDirection: 'row', gap: 6 }}>
        {STEPS.map((_, k) => (
          <View key={k} style={{ flex: 1, height: 3, borderRadius: 2, backgroundColor: k <= i ? C.ink : C.placeholder }} />
        ))}
      </View>
      <View style={{ flex: 1, justifyContent: 'flex-end', gap: 14, paddingBottom: 28 }}>
        <Ionicons name={step.icon} size={56} color={C.ink} />
        <Txt style={{ color: C.textDim, fontWeight: '700', fontSize: 14, marginTop: 10 }}>
          How ChronoMap works, step {i + 1} of {STEPS.length}
        </Txt>
        <H style={{ fontSize: 36, lineHeight: 40, letterSpacing: -0.5 }}>{step.title}</H>
        <P style={{ fontSize: 17, lineHeight: 26 }}>{step.body}</P>
      </View>
    </Screen>
  );
}
