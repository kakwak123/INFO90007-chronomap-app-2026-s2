import { Ionicons } from '@expo/vector-icons';
import { View } from 'react-native';

import { Btn, Card, H2, type IconName, Label, ModelStage, Rows, Screen, Toggle, Txt } from '@/ui/kit';
import { C } from '@/ui/theme';

const APPS: { name: string; icon: IconName }[] = [
  { name: 'Instagram', icon: 'logo-instagram' },
  { name: 'WhatsApp', icon: 'logo-whatsapp' },
  { name: 'Link', icon: 'link-outline' },
  { name: 'QR', icon: 'qr-code-outline' },
];

const OPTIONS = [
  { label: 'Include my contributor name', on: true },
  { label: 'Credit the other 3 contributors', on: true },
  { label: 'Allow reuse under CC BY-SA', on: false },
];

export default function Share() {
  return (
    <Screen title="Share" subtitle="Royal Melbourne Hospital" footer={<Btn label="Copy link" icon="link-outline" />}>
      <Label>Post preview</Label>
      <Card style={{ gap: 12 }}>
        <ModelStage height={170} />
        <H2>I helped build this</H2>
        <Txt style={{ color: C.textDim, fontSize: 13, lineHeight: 19 }}>
          Royal Melbourne Hospital at golden hour, captured with 3 strangers in a 5 minute window.
        </Txt>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <Ionicons name="link-outline" size={16} color={C.ink} />
          <Txt style={{ color: C.ink, fontSize: 13, textDecorationLine: 'underline' }}>link.chronomap.app/3d/merf</Txt>
        </View>
      </Card>

      <Rows>
        {OPTIONS.map((o) => (
          <View key={o.label} style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <Txt style={{ color: C.text, fontSize: 15, flex: 1 }}>{o.label}</Txt>
            <Toggle on={o.on} />
          </View>
        ))}
      </Rows>

      <Label>Share via</Label>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        {APPS.map((a) => (
          <View key={a.name} style={{ alignItems: 'center', gap: 6 }}>
            <View style={{ width: 56, height: 56, borderRadius: 28, backgroundColor: C.surface, borderWidth: 1, borderColor: C.borderStrong, alignItems: 'center', justifyContent: 'center' }}>
              <Ionicons name={a.icon} size={24} color={C.ink} />
            </View>
            <Txt style={{ color: C.textDim, fontSize: 12 }}>{a.name}</Txt>
          </View>
        ))}
      </View>
    </Screen>
  );
}
