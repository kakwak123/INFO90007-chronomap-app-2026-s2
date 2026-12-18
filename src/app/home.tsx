import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, View } from 'react-native';

import { Avatar, Btn, Card, H, Label, NavBar, Pill, Rows, Screen, Tabs, Txt } from '@/ui/kit';
import { EVENTS, REQUESTS, SESSIONS } from '@/ui/mock';
import { C, R } from '@/ui/theme';

type Tab = 'nearby' | 'requests' | 'events';
const TABS: { key: Tab; label: string }[] = [
  { key: 'nearby', label: 'Nearby' },
  { key: 'requests', label: 'Requests' },
  { key: 'events', label: 'Events' },
];

const toRules = (next: string) => router.push({ pathname: '/rules', params: { next } });
const isTab = (v: unknown): v is Tab => TABS.some((t) => t.key === v);

export default function Home() {
  // The NavBar's Explore, Requests and Events items open Home on their own tab via `?tab=`.
  const { tab: asked } = useLocalSearchParams<{ tab?: string }>();
  const [tab, setTab] = useState<Tab>(isTab(asked) ? asked : 'nearby');
  const [seen, setSeen] = useState(asked);
  if (asked !== seen) {
    setSeen(asked);
    if (isTab(asked)) setTab(asked);
  }
  const navIndex = tab === 'nearby' ? 0 : tab === 'requests' ? 1 : 2;

  return (
    <Screen back={false} nav={<NavBar active={navIndex} />}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
        <H>ChronoMap 3D</H>
        <View style={{ flex: 1 }} />
        <Pressable onPress={() => router.push('/notifications')} hitSlop={10} accessibilityRole="button" accessibilityLabel="Notifications" style={({ pressed }) => ({ opacity: pressed ? 0.5 : 1 })}>
          <Ionicons name="notifications-outline" size={22} color={C.text} />
        </Pressable>
        <Pressable onPress={() => router.push('/about')} hitSlop={10} accessibilityRole="button" accessibilityLabel="About ChronoMap 3D" style={({ pressed }) => ({ opacity: pressed ? 0.5 : 1 })}>
          <Ionicons name="information-circle-outline" size={22} color={C.text} />
        </Pressable>
      </View>

      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: C.surface, borderWidth: 1, borderColor: C.border, borderRadius: R.sm + 2, paddingHorizontal: 14, height: 48 }}>
        <Ionicons name="search" size={18} color={C.textDim} />
        <Txt style={{ color: C.textDim, fontSize: 15 }}>Search landmarks…</Txt>
      </View>

      {/* The crowd, made visible. This is the first thing the demo video shows. */}
      <Card tone="amber" style={{ flexDirection: 'row', gap: 12, alignItems: 'center' }}>
        <Ionicons name="people" size={26} color={C.amberInk} />
        <View style={{ flex: 1 }}>
          <Txt style={{ color: C.text, fontWeight: '700', fontSize: 15 }}>3 people are here right now</Txt>
          <Txt style={{ color: C.textDim, fontSize: 13, marginTop: 2 }}>2 of them want the bluestone arch captured</Txt>
        </View>
        <Btn label="Host" small onPress={() => toRules('/create')} />
      </Card>

      <Tabs tabs={TABS} value={tab} onChange={setTab} />

      {tab === 'nearby' && (
        <>
          <Label>Live near you</Label>
          <Rows>
            {SESSIONS.map((x) => (
              <View key={x.id} style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                <View style={{ flex: 1, gap: 4 }}>
                  <Txt style={{ color: C.text, fontWeight: '700', fontSize: 16 }}>{x.name}</Txt>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                    <Pill text={x.tag} tone={x.tone} />
                    <Txt style={{ color: C.textDim, fontSize: 13 }}>{x.detail}</Txt>
                  </View>
                </View>
                <Btn label="Join" small variant="secondary" onPress={() => toRules('/rally')} />
              </View>
            ))}
          </Rows>
          <Card style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
            <Ionicons name="qr-code-outline" size={20} color={C.textDim} />
            <Txt style={{ color: C.textDim, fontSize: 13, flex: 1 }}>Have a 4-letter code or QR?</Txt>
            <Btn label="Enter" small onPress={() => toRules('/rally')} />
          </Card>
        </>
      )}

      {tab === 'requests' && (
        <>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Label>Places the community wants</Label>
            <View style={{ flex: 1 }} />
            <Txt style={{ color: C.textDim, fontSize: 12 }}>Nearest first</Txt>
          </View>
          <Rows>
          {REQUESTS.map((r) => (
            <View key={r.id} style={{ gap: 10 }}>
              <Pressable onPress={() => router.push('/request-detail')} accessibilityRole="button" style={({ pressed }) => ({ flexDirection: 'row', alignItems: 'center', gap: 12, opacity: pressed ? 0.6 : 1 })}>
                <View style={{ flex: 1, gap: 2 }}>
                  <Txt style={{ color: C.text, fontWeight: '700', fontSize: 16 }}>{r.name}</Txt>
                  <Txt style={{ color: C.textDim, fontSize: 13 }}>{r.detail}</Txt>
                </View>
                <Ionicons name="chevron-forward" size={18} color={C.textDim} />
              </Pressable>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                <Pill text={r.needs} tone="accent" />
                <Ionicons name="thumbs-up-outline" size={14} color={C.textDim} />
                <Txt style={{ color: C.textDim, fontSize: 12 }}>{r.votes} want this</Txt>
                <View style={{ flex: 1 }} />
                {/* Not wired: no onPress on this or the Events "I'm in" below, so both look live and do nothing (AGY audit, 19 Dec 2026). */}
                <Btn label="I'm in" small variant="secondary" />
              </View>
            </View>
          ))}
          </Rows>
        </>
      )}

      {tab === 'events' && (
        <>
          <Label>Planned visits you can join</Label>
          <Rows>
          {EVENTS.map((e) => (
            <View key={e.id} style={{ gap: 10 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                <View style={{ flex: 1, gap: 2 }}>
                  <Txt style={{ color: C.text, fontWeight: '700', fontSize: 16 }}>{e.name}</Txt>
                  <Txt style={{ color: C.textDim, fontSize: 13 }}>{e.when}</Txt>
                  <Txt style={{ color: C.textDim, fontSize: 13 }}>{e.who}</Txt>
                </View>
              </View>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                <Pill text={e.cond} tone="accent" />
                <View style={{ flexDirection: 'row' }}>
                  {['M', 'D', 'A'].map((i, k) => (
                    <View key={i} style={{ marginLeft: k === 0 ? 0 : -8 }}>
                      <Avatar initial={i} size={26} />
                    </View>
                  ))}
                </View>
                <View style={{ flex: 1 }} />
                <Btn label="I'm in" small />
              </View>
            </View>
          ))}
          </Rows>
          <Btn label="Plan a visit" icon="add" variant="secondary" onPress={() => toRules('/create')} />
        </>
      )}
    </Screen>
  );
}
