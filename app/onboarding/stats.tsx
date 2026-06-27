import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, TextInput } from 'react-native';
import { router } from 'expo-router';
import Slider from '@react-native-community/slider';
import { useColors } from '../../context/ThemeContext';
import { FontFamily, FontSize } from '../../constants/typography';
import { Spacing, Radius } from '../../constants/layout';
import { StepWrapper } from '../../components/onboarding/StepWrapper';
import { Button } from '../../components/ui/Button';
import { useProfileStore } from '../../store/profileStore';

export default function StatsScreen() {
  const { onboarding, updateOnboarding } = useProfileStore();
  const [name, setName] = useState(onboarding.name ?? '');
  const [age, setAge] = useState(onboarding.age ?? 25);
  const [height, setHeight] = useState(onboarding.height_cm ?? 175);
  const [weight, setWeight] = useState(onboarding.weight_kg ?? 75);
  const [targetWeight, setTargetWeight] = useState(onboarding.target_weight_kg ?? 70);
  const C = useColors();
  const s = useMemo(() => makeStyles(C), [C]);

  const handleNext = () => {
    updateOnboarding({ name, age, height_cm: height, weight_kg: weight, target_weight_kg: targetWeight });
    router.push('/onboarding/level');
  };

  return (
    <StepWrapper
      step={3}
      total={6}
      title="Your stats"
      subtitle="Used to calculate your calorie targets and tailor your plan."
      footer={<Button label="Continue" onPress={handleNext} />}
    >
      <View style={s.fields}>
        <View style={s.field}>
          <Text style={s.label}>Your Name</Text>
          <TextInput
            style={s.input}
            value={name}
            onChangeText={setName}
            placeholder="First name"
            placeholderTextColor={C.textDim}
          />
        </View>

        <SliderField label="Age" value={age} min={14} max={80} unit="yrs" onChange={setAge} />
        <SliderField label="Height" value={height} min={140} max={220} unit="cm" onChange={setHeight} />
        <SliderField label="Current Weight" value={weight} min={40} max={200} unit="kg" onChange={setWeight} />
        <SliderField label="Target Weight" value={targetWeight} min={40} max={200} unit="kg" onChange={setTargetWeight} />
      </View>
    </StepWrapper>
  );
}

function SliderField({
  label,
  value,
  min,
  max,
  unit,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  unit: string;
  onChange: (v: number) => void;
}) {
  const C = useColors();
  return (
    <View style={{ gap: Spacing.xs }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <Text style={{ fontFamily: FontFamily.medium, fontSize: FontSize.base, color: C.text }}>{label}</Text>
        <Text style={{ fontFamily: FontFamily.bold, fontSize: FontSize.xl, color: C.vivid3 }}>
          {Math.round(value)}{' '}
          <Text style={{ fontFamily: FontFamily.regular, fontSize: FontSize.sm, color: C.textMuted }}>{unit}</Text>
        </Text>
      </View>
      <Slider
        style={{ width: '100%', height: 40 }}
        minimumValue={min}
        maximumValue={max}
        step={1}
        value={value}
        onValueChange={onChange}
        minimumTrackTintColor={C.vivid3}
        maximumTrackTintColor={C.border}
        thumbTintColor={C.vivid3}
      />
    </View>
  );
}

function makeStyles(C: ReturnType<typeof useColors>) {
  return StyleSheet.create({
    fields: { gap: Spacing.base },
    field: { gap: Spacing.xs },
    label: { fontFamily: FontFamily.medium, fontSize: FontSize.base, color: C.text },
    input: {
      backgroundColor: C.cardBg,
      borderRadius: Radius.md,
      borderWidth: 1,
      borderColor: C.border,
      padding: Spacing.md,
      fontFamily: FontFamily.regular,
      fontSize: FontSize.base,
      color: C.text,
    },
  });
}
