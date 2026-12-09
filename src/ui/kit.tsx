import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import { Platform, Pressable, ScrollView, StyleProp, StyleSheet, Text, TextProps, TextStyle, View, ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { C, R } from './theme';

export type IconName = React.ComponentProps<typeof Ionicons>['name'];

export type Tone = 'outline' | 'filled' | 'accent' | 'live' | 'good';

const TONES: Record<Tone, { bg?: string; fg: string; border?: string }> = {
  outline: { fg: C.text, border: C.borderStrong },
  filled: { bg: C.ink, fg: C.onInk },
  accent: { bg: C.amberSoft, fg: C.amberInk },
  live: { bg: C.liveSoft, fg: C.live },
  good: { bg: C.successSoft, fg: C.success },
};

/**
 * Archivo (SIL Open Font License 1.1, files in assets/fonts) in three weights. Each weight is its
 * own font file, so a weight is chosen by family name and never by `fontWeight`, which would make
 * Android and the web fake a bold on top of the real one.
 */
export const FONTS = {
  Archivo_400Regular: require('@/assets/fonts/Archivo_400Regular.ttf'),
  Archivo_600SemiBold: require('@/assets/fonts/Archivo_600SemiBold.ttf'),
  Archivo_800ExtraBold: require('@/assets/fonts/Archivo_800ExtraBold.ttf'),
};

/** Widest the app is allowed to grow. It is a phone layout, so a desktop browser gets a column. */
const COLUMN = 520;

/** Keyboard focus ring, in the one colour the palette keeps for "you are here". */
const FOCUS: ViewStyle = { outlineWidth: 2, outlineColor: C.location, outlineStyle: 'solid', outlineOffset: 2 };

/** React Native Web reports hover and focus on a Pressable; native only reports `pressed`. */
type PressState = { pressed: boolean; hovered?: boolean; focused?: boolean };

// The ring is for people moving by keyboard. A tap or click also focuses a Pressable on the web,
// and a ring left behind after every click reads as a selection, so remember which input was last.
let byKeyboard = false;
if (Platform.OS === 'web' && typeof document !== 'undefined') {
  document.addEventListener('keydown', (e) => { if (e.key === 'Tab') byKeyboard = true; }, true);
  document.addEventListener('pointerdown', () => { byKeyboard = false; }, true);
}
const ring = (st: PressState) => (st.focused && byKeyboard ? FOCUS : null);

/**
 * The only text element screens should use. It reads the `fontWeight` it is given and swaps it for
 * the matching Archivo file: 800 and up is ExtraBold, 600 and 700 are SemiBold, the rest Regular.
 * Figures are tabular everywhere, because nearly every number in this app sits in a column or
 * ticks (photo counts, scores, the capture window).
 */
export function Txt({ style, ...rest }: TextProps) {
  const flat = StyleSheet.flatten(style) ?? {};
  const w = flat.fontWeight === 'bold' ? 700 : Number(flat.fontWeight ?? 400);
  const fontFamily = w >= 800 ? 'Archivo_800ExtraBold' : w >= 600 ? 'Archivo_600SemiBold' : 'Archivo_400Regular';
  return <Text {...rest} style={[flat, { fontFamily, fontWeight: 'normal', fontVariant: ['tabular-nums'] }]} />;
}

export function Screen({
  title,
  subtitle,
  back = true,
  scroll = true,
  dark = false,
  footer,
  nav,
  right,
  children,
}: {
  title?: string;
  subtitle?: string;
  back?: boolean;
  scroll?: boolean;
  dark?: boolean;
  footer?: React.ReactNode;
  /** Rendered flush to the bottom edge, outside the footer's padding. For NavBar. */
  nav?: React.ReactNode;
  right?: React.ReactNode;
  children: React.ReactNode;
}) {
  const insets = useSafeAreaInsets();
  const fg = dark ? C.onInk : C.text;
  const body = scroll ? (
    <ScrollView contentContainerStyle={[s.column, { padding: 20, paddingBottom: 28, gap: 14 }]} showsVerticalScrollIndicator={false}>
      {children}
    </ScrollView>
  ) : (
    <View style={[s.column, { flex: 1, padding: 20, gap: 14 }]}>{children}</View>
  );
  return (
    <View style={{ flex: 1, backgroundColor: dark ? C.text : C.bg, paddingTop: insets.top }}>
      {(title || back || right) && (
        <View style={[s.column, s.header]}>
          {back ? (
            <Pressable
              onPress={() => router.back()}
              hitSlop={12}
              accessibilityRole="button"
              accessibilityLabel="Go back"
              style={(st: PressState) => [s.iconBtn, (st.pressed || st.hovered) && { backgroundColor: dark ? 'rgba(255,255,255,0.16)' : C.surfaceAlt }, ring(st)]}>
              <Ionicons name="arrow-back" size={22} color={fg} />
            </Pressable>
          ) : (
            <View style={s.iconBtn} />
          )}
          <View style={{ flex: 1 }}>
            {title ? (
              <Txt numberOfLines={1} style={[s.headerTitle, { color: fg }]}>
                {title}
              </Txt>
            ) : null}
            {subtitle ? (
              <Txt numberOfLines={1} style={[s.headerSub, { color: dark ? C.borderStrong : C.textDim }]}>
                {subtitle}
              </Txt>
            ) : null}
          </View>
          {right ?? <View style={s.iconBtn} />}
        </View>
      )}
      <View style={{ flex: 1 }}>{body}</View>
      {footer ? (
        <View style={{ borderTopWidth: 1, borderTopColor: dark ? 'transparent' : C.border, backgroundColor: dark ? C.text : C.bg }}>
          <View style={[s.column, { paddingHorizontal: 20, paddingTop: 12, paddingBottom: nav ? 12 : Math.max(insets.bottom, 16), gap: 8 }]}>{footer}</View>
        </View>
      ) : null}
      {nav}
      {!footer && !nav ? <View style={{ height: insets.bottom }} /> : null}
    </View>
  );
}

export function Btn({
  label,
  onPress,
  icon,
  variant = 'primary',
  style,
  small,
  disabled,
}: {
  label: string;
  onPress?: () => void;
  icon?: IconName;
  variant?: 'primary' | 'secondary' | 'ghost' | 'amber';
  style?: StyleProp<ViewStyle>;
  small?: boolean;
  disabled?: boolean;
}) {
  // Rest, then hover or press. Tone steps instead of opacity, so a pressed button never looks
  // disabled and a disabled one never looks half-loaded.
  const look = {
    primary: { bg: C.ink, on: C.text, fg: C.onInk, border: C.ink },
    amber: { bg: C.amber, on: C.amberInk, fg: C.text, border: C.amber },
    secondary: { bg: C.surface, on: C.inkSoft, fg: C.ink, border: C.ink },
    ghost: { bg: 'transparent', on: C.surfaceAlt, fg: C.textDim, border: 'transparent' },
  }[variant];
  return (
    <Pressable
      onPress={disabled ? undefined : onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityState={{ disabled: !!disabled }}
      hitSlop={small ? 6 : 0}
      style={(st: PressState) => {
        const active = !disabled && (st.pressed || st.hovered);
        return [
          s.btn,
          small && { height: 36, borderRadius: R.sm, paddingHorizontal: 14 },
          { backgroundColor: active ? look.on : look.bg, borderColor: active && variant !== 'secondary' ? look.on : look.border },
          disabled && { backgroundColor: C.surfaceAlt, borderColor: C.border },
          ring(st),
          style,
        ];
      }}>
      {(st: PressState) => {
        const fg = disabled ? C.textDim : variant === 'amber' && (st.pressed || st.hovered) ? C.onInk : look.fg;
        return (
          <>
            {icon ? <Ionicons name={icon} size={small ? 15 : 18} color={fg} /> : null}
            <Txt numberOfLines={1} style={[s.btnText, { color: fg }, small && { fontSize: 13 }]}>
              {label}
            </Txt>
          </>
        );
      }}
    </Pressable>
  );
}

export function Card({ children, style, tone }: { children: React.ReactNode; style?: StyleProp<ViewStyle>; tone?: 'amber' | 'ink' | 'live' | 'good' | 'alt' }) {
  const bg =
    tone === 'amber' ? C.amberSoft : tone === 'ink' ? C.inkSoft : tone === 'live' ? C.liveSoft : tone === 'good' ? C.successSoft : tone === 'alt' ? C.surfaceAlt : C.surface;
  return <View style={[s.card, { backgroundColor: bg }, tone ? { borderColor: 'transparent' } : null, style]}>{children}</View>;
}

/**
 * One bordered surface holding several rows, split by hairlines. For lists of like things
 * (sessions, people, scores), so that a list reads as a list instead of a stack of separate cards.
 */
export function Rows({ children, style }: { children: React.ReactNode; style?: StyleProp<ViewStyle> }) {
  return (
    <View style={[s.card, { padding: 0, overflow: 'hidden' }, style]}>
      {React.Children.toArray(children).map((child, i) => (
        <View key={i} style={{ paddingHorizontal: 14, paddingVertical: 12, borderTopWidth: i === 0 ? 0 : 1, borderTopColor: C.border }}>
          {child}
        </View>
      ))}
    </View>
  );
}

export function H({ children, style }: { children: React.ReactNode; style?: TextStyle }) {
  return <Txt style={[{ color: C.text, fontSize: 26, lineHeight: 30, fontWeight: '800', letterSpacing: -0.2 }, style]}>{children}</Txt>;
}

export function H2({ children, style }: { children: React.ReactNode; style?: TextStyle }) {
  return <Txt style={[{ color: C.text, fontSize: 19, lineHeight: 24, fontWeight: '800', letterSpacing: 0 }, style]}>{children}</Txt>;
}

export function P({ children, style }: { children: React.ReactNode; style?: TextStyle }) {
  return <Txt style={[{ color: C.textDim, fontSize: 15, lineHeight: 22 }, style]}>{children}</Txt>;
}

export function Label({ children }: { children: React.ReactNode }) {
  return <Txt style={s.label}>{children}</Txt>;
}

export function Avatar({
  initial,
  size = 34,
  filled = false,
  tone,
}: {
  initial: string;
  size?: number;
  filled?: boolean;
  tone?: 'default' | 'filled' | 'amber';
}) {
  const t = tone ?? (filled ? 'filled' : 'default');
  const bg = t === 'amber' ? C.amber : t === 'filled' ? C.ink : C.surface;
  const fg = t === 'default' ? C.ink : t === 'amber' ? C.text : C.onInk;
  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        backgroundColor: bg,
        borderWidth: 1.5,
        borderColor: t === 'default' ? C.ink : bg,
        alignItems: 'center',
        justifyContent: 'center',
      }}>
      <Txt style={{ color: fg, fontWeight: '800', fontSize: size * 0.4 }}>{initial}</Txt>
    </View>
  );
}

export function Pill({ text, filled, tone }: { text: string; filled?: boolean; tone?: Tone }) {
  const t = TONES[tone ?? (filled ? 'filled' : 'outline')];
  return (
    <View
      style={[
        s.pill,
        { backgroundColor: t.bg ?? 'transparent', borderColor: t.border ?? 'transparent', borderWidth: t.border ? 1 : 0 },
      ]}>
      {tone === 'live' ? <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: C.live }} /> : null}
      <Txt style={{ color: t.fg, fontSize: 12, lineHeight: 16, fontWeight: '700' }}>{text}</Txt>
    </View>
  );
}

export function Field({ label, value, icon }: { label: string; value: string; icon?: IconName }) {
  return (
    <View style={{ gap: 6 }}>
      <Label>{label}</Label>
      <View style={s.field}>
        <Txt style={{ color: C.text, fontSize: 16, flex: 1 }}>{value}</Txt>
        {icon ? <Ionicons name={icon} size={18} color={C.textDim} /> : null}
      </View>
    </View>
  );
}

export function Thumb({ size = 44, icon = 'image-outline', tone }: { size?: number; icon?: IconName; tone?: 'ink' | 'amber' }) {
  const bg = tone === 'ink' ? C.inkSoft : tone === 'amber' ? C.amberSoft : C.placeholder;
  const fg = tone === 'ink' ? C.ink : tone === 'amber' ? C.amberInk : C.textDim;
  return (
    <View style={{ width: size, height: size, borderRadius: R.sm, backgroundColor: bg, alignItems: 'center', justifyContent: 'center' }}>
      <Ionicons name={icon} size={size * 0.45} color={fg} />
    </View>
  );
}

/**
 * Where a 3D model is shown. Dark, because dark means you are looking at the thing itself: the
 * same rule the filming screen already follows. `bleed` cancels the Screen's 20px padding so the
 * stage runs edge to edge. Children are laid over the bottom-left corner.
 */
export function ModelStage({ height, bleed, children }: { height: number; bleed?: boolean; children?: React.ReactNode }) {
  const glyph = Math.round(Math.min(height * 0.5, 132));
  return (
    <View
      style={[
        { height, backgroundColor: C.text, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
        bleed ? { marginHorizontal: -20, marginTop: -20 } : { borderRadius: R.sm + 2 },
      ]}>
      {/* The turntable the model sits on: two rings seen from above the horizon. */}
      {[1.9, 1.35].map((k) => (
        <View
          key={k}
          style={{
            position: 'absolute',
            width: glyph * k,
            height: glyph * k,
            borderRadius: (glyph * k) / 2,
            borderWidth: 1,
            borderColor: 'rgba(255,255,255,0.22)',
            transform: [{ translateY: glyph * 0.42 }, { scaleY: 0.24 }],
          }}
        />
      ))}
      <Ionicons name="cube-outline" size={glyph} color={C.onInk} />
      {children ? <View style={{ position: 'absolute', left: bleed ? 20 : 12, right: bleed ? 20 : 12, bottom: bleed ? 18 : 10 }}>{children}</View> : null}
    </View>
  );
}

export function Note({ icon, title, children }: { icon: IconName; title: string; children: React.ReactNode }) {
  return (
    <View style={{ flexDirection: 'row', gap: 12, borderLeftWidth: 2, borderLeftColor: C.borderStrong, paddingLeft: 12, paddingVertical: 2 }}>
      <View style={{ flex: 1, gap: 3 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <Ionicons name={icon} size={17} color={C.ink} />
          <Txt style={{ color: C.text, fontWeight: '700', fontSize: 15, flex: 1 }}>{title}</Txt>
        </View>
        <Txt style={{ color: C.textDim, fontSize: 14, lineHeight: 20 }}>{children}</Txt>
      </View>
    </View>
  );
}

/** Horizontal segmented control, used for the Nearby / Requests / Events switch. */
export function Tabs<T extends string>({ tabs, value, onChange }: { tabs: { key: T; label: string }[]; value: T; onChange: (k: T) => void }) {
  return (
    <View accessibilityRole="tablist" style={{ flexDirection: 'row', borderBottomWidth: 1, borderBottomColor: C.border }}>
      {tabs.map((t) => {
        const on = t.key === value;
        return (
          <Pressable
            key={t.key}
            onPress={() => onChange(t.key)}
            accessibilityRole="tab"
            accessibilityState={{ selected: on }}
            style={(st: PressState) => [
              { paddingVertical: 10, marginRight: 22, marginBottom: -1, borderBottomWidth: 2, borderBottomColor: on ? C.ink : 'transparent' },
              !on && (st.pressed || st.hovered) && { borderBottomColor: C.borderStrong },
              ring(st),
            ]}>
            <Txt style={{ color: on ? C.text : C.textDim, fontWeight: '700', fontSize: 15 }}>{t.label}</Txt>
          </Pressable>
        );
      })}
    </View>
  );
}

export function Stat({ value, label }: { value: string; label: string }) {
  return (
    <View style={{ flex: 1, borderLeftWidth: 1, borderLeftColor: C.borderStrong, paddingLeft: 10, gap: 1 }}>
      <Txt style={{ color: C.text, fontSize: 24, lineHeight: 28, fontWeight: '800', letterSpacing: -0.4 }}>{value}</Txt>
      <Txt style={{ color: C.textDim, fontSize: 13 }}>{label}</Txt>
    </View>
  );
}

export function Bar({ pct, color = C.ink }: { pct: number; color?: string }) {
  return (
    <View style={{ height: 6, borderRadius: 3, backgroundColor: C.placeholder, overflow: 'hidden' }}>
      <View style={{ width: `${Math.max(0, Math.min(1, pct)) * 100}%`, height: 6, borderRadius: 3, backgroundColor: color }} />
    </View>
  );
}

export type Dot = { a: number; r: number; s: 'ok' | 'thin' | 'me' };
export type Who = { a: number; r: number; i: string; host?: boolean };

/**
 * Coverage radar. Angles are degrees clockwise from north, radii are 0..1 of the outer ring.
 * Deliberately approximate - see the "this is a guide, not proof" note on the coverage screen.
 */
export function Radar({ size = 230, dots = [], people = [] }: { size?: number; dots?: Dot[]; people?: Who[] }) {
  const rad = size / 2;
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      {[1, 0.66, 0.33].map((k) => (
        <View
          key={k}
          style={{
            position: 'absolute',
            width: size * k,
            height: size * k,
            borderRadius: (size * k) / 2,
            borderWidth: 1,
            borderColor: C.border,
            backgroundColor: k === 1 ? C.surface : 'transparent',
          }}
        />
      ))}
      <Txt style={{ position: 'absolute', top: 6, color: C.textDim, fontSize: 11, fontWeight: '700' }}>N</Txt>
      <View style={{ width: 18, height: 18, borderRadius: 9, backgroundColor: C.ink }} />
      {dots.map((d, i) => {
        const t = (d.a * Math.PI) / 180;
        const col = d.s === 'ok' ? C.success : d.s === 'me' ? C.amber : C.surface;
        const brd = d.s === 'ok' ? C.success : d.s === 'me' ? C.amber : C.borderStrong;
        const sz = d.s === 'me' ? 18 : 15;
        return (
          <View
            key={i}
            style={{
              position: 'absolute',
              width: sz,
              height: sz,
              borderRadius: sz / 2,
              backgroundColor: col,
              borderWidth: 2,
              borderColor: brd,
              transform: [{ translateX: Math.sin(t) * rad * d.r }, { translateY: -Math.cos(t) * rad * d.r }],
            }}
          />
        );
      })}
      {people.map((p, i) => {
        const t = (p.a * Math.PI) / 180;
        return (
          <View
            key={`p${i}`}
            style={{ position: 'absolute', transform: [{ translateX: Math.sin(t) * rad * p.r }, { translateY: -Math.cos(t) * rad * p.r }] }}>
            <Avatar initial={p.i} size={30} tone={p.host ? 'amber' : 'filled'} />
          </View>
        );
      })}
    </View>
  );
}

export function LegendDot({ color, text, hollow }: { color: string; text: string; hollow?: boolean }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
      <View style={{ width: 11, height: 11, borderRadius: 6, backgroundColor: hollow ? C.surface : color, borderWidth: 2, borderColor: color }} />
      <Txt style={{ color: C.textDim, fontSize: 13 }}>{text}</Txt>
    </View>
  );
}

export function Toggle({ on }: { on: boolean }) {
  return (
    <View style={{ width: 46, height: 27, borderRadius: 14, backgroundColor: on ? C.ink : C.surfaceAlt, padding: 3, alignItems: on ? 'flex-end' : 'flex-start' }}>
      <View style={{ width: 21, height: 21, borderRadius: 11, backgroundColor: C.surface }} />
    </View>
  );
}

// Explore, Requests and Events are the three tabs on Home, so each one names its tab. Without the
// `tab` param all three opened Home on Nearby (found by the 10 Dec 2026 AGY audit).
const NAV: { icon: IconName; label: string; href: string }[] = [
  { icon: 'compass-outline', label: 'Explore', href: '/home?tab=nearby' },
  { icon: 'location-outline', label: 'Requests', href: '/home?tab=requests' },
  { icon: 'calendar-outline', label: 'Events', href: '/home?tab=events' },
  { icon: 'person-outline', label: 'Profile', href: '/profile' },
];

export function NavBar({ active }: { active: number }) {
  const insets = useSafeAreaInsets();
  return (
    <View
      style={{
        flexDirection: 'row',
        justifyContent: 'center',
        paddingBottom: Math.max(insets.bottom, 10),
        backgroundColor: C.surface,
        borderTopWidth: 1,
        borderTopColor: C.border,
      }}>
      <View style={[s.column, { flexDirection: 'row' }]}>
      {NAV.map((n, i) => {
        const col = i === active ? C.ink : C.textDim;
        return (
          <Pressable
            key={n.label}
            onPress={() => router.push(n.href as '/home')}
            accessibilityRole="button"
            accessibilityState={{ selected: i === active }}
            style={(st: PressState) => [{ flex: 1, alignItems: 'center', gap: 4, paddingTop: 9 }, (st.pressed || st.hovered) && { backgroundColor: C.surfaceAlt }, ring(st)]}>
            <View style={{ position: 'absolute', top: 0, width: 28, height: 2, backgroundColor: i === active ? C.ink : 'transparent' }} />
            <Ionicons name={n.icon} size={22} color={col} />
            <Txt style={{ color: col, fontSize: 12, fontWeight: i === active ? '700' : '400' }}>{n.label}</Txt>
          </Pressable>
        );
      })}
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  column: { width: '100%', maxWidth: COLUMN, alignSelf: 'center' },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 8, gap: 4 },
  iconBtn: { width: 36, height: 36, borderRadius: R.sm, alignItems: 'center', justifyContent: 'center' },
  headerTitle: { fontSize: 17, lineHeight: 22, fontWeight: '700', textAlign: 'center' },
  headerSub: { fontSize: 13, lineHeight: 17, textAlign: 'center' },
  btn: { flexDirection: 'row', gap: 8, height: 52, borderRadius: R.md, borderWidth: 1.5, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 18 },
  btnText: { fontSize: 16, fontWeight: '700' },
  card: { backgroundColor: C.surface, borderRadius: R.lg - 2, borderWidth: 1, borderColor: C.border, padding: 14 },
  label: { color: C.textDim, fontSize: 13, lineHeight: 18, fontWeight: '700' },
  pill: { flexDirection: 'row', alignItems: 'center', gap: 5, borderRadius: R.pill, paddingHorizontal: 10, paddingVertical: 4 },
  field: { flexDirection: 'row', alignItems: 'center', backgroundColor: C.surface, borderWidth: 1, borderColor: C.border, borderRadius: R.sm + 2, paddingHorizontal: 14, height: 50 },
});
