import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

// A simple card showing a title and a value (used for summary stats)
export default function SummaryCard({ title, value, style }) {
  const { backgroundColor, color } = style || {};

  return (
    <View style={[styles.card, { backgroundColor }]}>
      <Text style={[styles.value, { color }]}>{value}</Text>
      <Text style={[styles.title, { color }]}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 110,
    margin: 8,
    padding: 10,
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
    alignItems: 'center',
  },
  value: {
    fontSize: 36,
    fontWeight: '900',
    textAlign: 'center',
    marginBottom: 5,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
});
