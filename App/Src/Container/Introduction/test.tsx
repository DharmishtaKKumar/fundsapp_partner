import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import Images from '../../../Assets/Images';

const Test: React.FC = () => {
  return (
    <View style={styles.container}>
      <Image
        source={Images.logo_with_name}
        resizeMode="contain"
        style={{ width: 100, height: 40 }}
      />
      <Text style={styles.text}>.. Coming Soon ..</Text>
    </View>
  );
};

export default Test;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center', // vertical center
    alignItems: 'center', // horizontal center
    backgroundColor: '#fff', // optional background
  },
  text: {
    fontSize: 12,
    fontWeight: '600',
    color: '#000',
  },
});
