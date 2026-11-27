
import React from 'react';

import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

import Ionicons from '@expo/vector-icons/Ionicons';

export const colors = {
  bg: '#F4F7FD',
  blue: '#2563EB',
  navy: '#172B4D',
  muted: '#71809B',
  line: '#E4EAF5',
};

export function Panel({ children, style }) {
  return (
    <View style={[styles.panel, style]}>
      {children}
    </View>
  );
}

export function Title({ children, right }) {
  return (
    <View style={styles.heading}>
      <Text style={styles.title}>{children}</Text>
      {right}
    </View>
  );
}

export function IconButton({ name, onPress, active }) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={styles.iconButton}
    >
      <Ionicons
        name={name}
        size={23}
        color={active ? '#F59E0B' : colors.blue}
      />
    </TouchableOpacity>
  );
}

export function Message({ children }) {
  return (
    <Text style={styles.message}>
      {children}
    </Text>
  );
}

const styles = StyleSheet.create({
  panel: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 18,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: colors.line,
  },

  heading: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 13,
  },

  title: {
    fontSize: 20,
    fontWeight: '800',
    color: colors.navy,
  },

  iconButton: {
    width: 42,
    height: 42,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#EAF1FF',
  },

  message: {
    fontSize: 15,
    color: colors.muted,
    lineHeight: 23,
    textAlign: 'center',
    marginVertical: 24,
  },
});
