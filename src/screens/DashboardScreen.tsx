
import React, { useState, useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList, Metal } from '../types/types';
import { fetchMetalPrice } from '../api/goldApi';
import MetalTile from '../components/MetalTile';

type DashboardScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  'Dashboard'
>;

type Props = {
  navigation: DashboardScreenNavigationProp;
};

const DashboardScreen: React.FC<Props> = ({ navigation }) => {
  const [gold, setGold] = useState<Metal | null>(null);
  const [silver, setSilver] = useState<Metal | null>(null);
  const [platinum, setPlatinum] = useState<Metal | null>(null);
  const [palladium, setPalladium] = useState<Metal | null>(null);

  const [loadingGold, setLoadingGold] = useState(true);
  const [loadingSilver, setLoadingSilver] = useState(true);
  const [loadingPlatinum, setLoadingPlatinum] = useState(true);
  const [loadingPalladium, setLoadingPalladium] = useState(true);

  useEffect(() => {
    fetchMetalPrice('Gold').then(data => {
      setGold(data);
      setLoadingGold(false);
    });
    fetchMetalPrice('Silver').then(data => {
      setSilver(data);
      setLoadingSilver(false);
    });
    fetchMetalPrice('Platinum').then(data => {
      setPlatinum(data);
      setLoadingPlatinum(false);
    });
    fetchMetalPrice('Palladium').then(data => {
      setPalladium(data);
      setLoadingPalladium(false);
    });
  }, []);

  const handlePress = (metal: Metal | null) => {
    if (metal) {
      navigation.navigate('Details', { metal });
    }
  };

  return (
    <View style={styles.container}>
      <MetalTile metal={gold} loading={loadingGold} onPress={() => handlePress(gold)} />
      <MetalTile metal={silver} loading={loadingSilver} onPress={() => handlePress(silver)} />
      <MetalTile metal={platinum} loading={loadingPlatinum} onPress={() => handlePress(platinum)} />
      <MetalTile metal={palladium} loading={loadingPalladium} onPress={() => handlePress(palladium)} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 10,
  },
});

export default DashboardScreen;
