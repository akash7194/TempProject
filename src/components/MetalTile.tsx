
import React from 'react';
import { View, Text, StyleSheet, ActivityIndicator, TouchableOpacity } from 'react-native';
import { Metal } from '../types/types';

type Props = {
  metal: Metal | null;
  loading: boolean;
  onPress: () => void;
};

const MetalTile: React.FC<Props> = ({ metal, loading, onPress }) => {
  return (
    <TouchableOpacity onPress={onPress} style={styles.container} disabled={loading}>
      {loading ? (
        <ActivityIndicator size="large" color="#0000ff" />
      ) : (
        metal && (
          <>
            <Text style={styles.metalName}>{metal.name}</Text>
            <Text style={styles.metalPrice}>$ {metal.price.toFixed(2)}</Text>
            <Text style={styles.timestamp}>{new Date(metal.timestamp).toLocaleTimeString()}</Text>
          </>
        )
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '45%',
    aspectRatio: 1,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    margin: '2.5%',
  },
  metalName: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  metalPrice: {
    fontSize: 18,
    marginTop: 8,
  },
  timestamp: {
    fontSize: 12,
    color: '#666',
    marginTop: 8,
  },
});

export default MetalTile;
