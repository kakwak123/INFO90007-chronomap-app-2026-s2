import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { View } from 'react-native';

import { Avatar, Bar, Btn, Label, Pill, Rows, Screen, Txt } from '@/ui/kit';
import { ON_SITE, ON_THE_WAY } from '@/ui/mock';
import { C, R } from '@/ui/theme';

/**
 * The quorum gate. This screen is the crowdsourcing argument made visual: the session is not a
 * group of friends who arrived together, it is strangers accumulating until there are enough of
 * them - and the capture clock does not exist yet.
 */
export default function Rally() {
  const onSite = ON_SITE.length;
  const needed = 4;

  return (
    <Screen
      title="Melbourne Museum"
      subtitle="Rally forming · golden hour"
      footer={
        <>
          <Btn label={`Start capture - needs ${needed} on site`} disabled onPress={() => router.replace('/briefing')} />
          <Btn label="Share rally link" icon="share-outline" variant="secondary" onPress={() => router.push('/share')} />
        </>
      }>
      {/* The count is the whole screen: everything else explains it or waits on it. */}
      <View style={{ gap: 10, paddingTop: 4 }}>
        <View style={{ flexDirection: 'row', alignItems: 'flex-end', gap: 10 }}>
          <Txt style={{ color: C.text, fontSize: 56, lineHeight: 58, fontWeight: '800', letterSpacing: -1.5 }}>
            {onSite} of {needed}
          </Txt>
          <Txt style={{ color: C.textDim, fontSize: 17, paddingBottom: 8 }}>on site</Txt>
          <View style={{ flex: 1 }} />
          <View style={{ paddingBottom: 10 }}>
            <Pill text="Expires 12:04" tone="live" />
          </View>
        </View>
        <Bar pct={onSite / needed} />
        <Txt style={{ color: C.textDim, fontSize: 14, lineHeight: 20 }}>
          Capture begins when {needed} people are inside the radius. Nobody is on a clock until then.
        </Txt>
      </View>

      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: C.inkSoft, borderRadius: R.sm + 2, paddingHorizontal: 12, paddingVertical: 10 }}>
        <Ionicons name="location" size={18} color={C.ink} />
        <Txt style={{ color: C.ink, fontSize: 14, fontWeight: '600', flex: 1 }}>Everyone must be inside an 80 m radius</Txt>
      </View>

      <Label>On site · ready</Label>
      <Rows>
        {ON_SITE.map((p) => (
          <View key={p.handle} style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <Avatar initial={p.initial} size={34} tone={p.host ? 'amber' : 'filled'} />
            <View style={{ flex: 1, gap: 2 }}>
              <Txt style={{ color: C.text, fontWeight: '700', fontSize: 15 }}>{p.handle}</Txt>
              <Txt style={{ color: C.textDim, fontSize: 13 }}>{p.detail}</Txt>
            </View>
            <Ionicons name="checkmark-circle" size={22} color={C.success} />
          </View>
        ))}
      </Rows>

      <Label>On the way</Label>
      <Rows style={{ backgroundColor: 'transparent', borderStyle: 'dashed', borderColor: C.borderStrong }}>
        {ON_THE_WAY.map((p) => (
          <View key={p.handle} style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <Avatar initial={p.initial} size={34} />
            <View style={{ flex: 1, gap: 2 }}>
              <Txt style={{ color: C.text, fontWeight: '700', fontSize: 15 }}>{p.handle}</Txt>
              <Txt style={{ color: C.textDim, fontSize: 13 }}>{p.detail}</Txt>
            </View>
            <Ionicons name="walk-outline" size={22} color={C.textDim} />
          </View>
        ))}
      </Rows>
    </Screen>
  );
}
