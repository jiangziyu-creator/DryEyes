import { View, Text } from 'react-native';
import { theme } from '@/constants/theme';
import { SymptomLog } from '@/types/symptoms';

export function SymptomChart({ data }: { data: SymptomLog[] }) {
  return (
    <View style={{ gap: 10 }}>
      {data.slice(0, 7).reverse().map((d) => {
        const avg = Math.round(
          (d.dryness + d.burning + d.redness + d.light_sensitivity + d.blurry_vision) /
            5
        );

        return (
          <View key={d.log_date}>
            <Text style={{ color: theme.colors.muted }}>
              {d.log_date} · {avg}/10
            </Text>
            <View
              style={{
                height: 8,
                backgroundColor: theme.colors.primarySoft,
                borderRadius: 99,
                overflow: 'hidden',
              }}
            >
              <View
                style={{
                  height: 8,
                  width: `${Math.min(100, avg * 10)}%`,
                  backgroundColor: theme.colors.primary,
                  borderRadius: 99,
                }}
              />
            </View>
          </View>
        );
      })}
    </View>
  );
}

export default SymptomChart;
