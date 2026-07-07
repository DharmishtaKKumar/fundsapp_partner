/* File : view-training-recouses.tsx
 * Description : Learn with FundsApp - training resources screen
 * Version : v1.0
 */

import React, { useState } from 'react';
import {
  View,
  StatusBar,
  ScrollView,
  ImageBackground,
  Text,
  TouchableOpacity,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';

import { Styles, COLORS, CONSTANTS } from '../../../Theme';
import { myEdges } from '../../../Helper/type-models';
import Images from '../../../Assets/Images';
import Icon from '../../../Assets/icon';

const CATEGORIES = [
  { key: 'all', label: 'All' },
  { key: 'trending', label: 'Trending' },
  { key: 'investment', label: 'Investment' },
  { key: 'financial', label: 'Financial' },
];

type Resource = {
  id: number;
  category: string;
  tag: string;
  title: string;
  description: string;
  bgColor: string;
};

const RESOURCES: Resource[] = [
  {
    id: 1,
    category: 'investment',
    tag: 'INVESTMENT',
    title: 'Invest like professional',
    description: 'Explore funds aligned with your goals.',
    bgColor: '#E6F4E6',
  },
  {
    id: 2,
    category: 'financial',
    tag: 'FINANCIAL PLANNING',
    title: 'Sharpen Your Investment Edge',
    description: 'Stay ahead with expert insights and strategies.',
    bgColor: '#FCE4C8',
  },
  {
    id: 3,
    category: 'investment',
    tag: 'INVESTMENT',
    title: 'Invest like professional',
    description: 'Explore funds aligned with your goals.',
    bgColor: '#E6F4E6',
  },
];

function ViewTrainingResources(): React.JSX.Element {
  const navigation = useNavigation<any>();
  const [activeCategory, setActiveCategory] = useState('all');

  const _goBack = () => navigation.goBack();

  const _openResource = (resource: Resource) =>
    navigation.navigate('training-resource-detail', { resource });

  const filteredResources =
    activeCategory === 'all'
      ? RESOURCES
      : RESOURCES.filter((item) => item.category === activeCategory);

  return (
    <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorPureWhite]} edges={myEdges}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.PURE_WHITE} />

      <View style={[Styles.flexOne]}>
        <ImageBackground source={Images.bg} style={[Styles.fullWidth, Styles.fullHeight]}>
          <ScrollView
            style={[Styles.flexOne]}
            keyboardShouldPersistTaps="always"
            bounces={false}
            showsVerticalScrollIndicator={false}
            overScrollMode="never"
          >
            <View style={[Styles.flexOne, Styles.paddingTop20, Styles.paddingHorizontal16]}>
              {/* Back arrow */}
              <TouchableOpacity
                activeOpacity={CONSTANTS.activeOpacity}
                onPress={_goBack}
                hitSlop={{ top: 10, left: 10, right: 10, bottom: 10 }}
                style={Styles.marginBottom16}
              >
                <Icon name="arrow-left" size={CONSTANTS.Width24} color={COLORS.BLACK} />
              </TouchableOpacity>

              {/* Heading */}
              <Text
                style={[
                  Styles.fontSize20,
                  Styles.lineHeight28,
                  Styles.rubikSemibold,
                  Styles.colorCynder,
                  Styles.marginBottom16,
                ]}
              >
                Learn with{' '}
                <Text
                  style={[
                    Styles.fontSize20,
                    Styles.lineHeight24,
                    Styles.rubikSemibold,
                    Styles.colorPrimary,
                  ]}
                >
                  FundsApp
                </Text>
              </Text>

              {/* Category tabs */}
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                bounces={false}
                overScrollMode="never"
                contentContainerStyle={[Styles.paddingVertical8]}
              >
                {CATEGORIES.map((item, index) => {
                  const isActive = activeCategory === item.key;
                  return (
                    <TouchableOpacity
                      key={item.key}
                      activeOpacity={CONSTANTS.activeOpacity}
                      onPress={() => setActiveCategory(item.key)}
                      style={[
                        Styles.paddingHorizontal20,
                        Styles.paddingVertical10,
                        Styles.borderRadius32,
                        Styles.borderWidth2,
                        index !== CATEGORIES.length - 1 && Styles.marginRight8,
                        isActive
                          ? [Styles.borderColorPrimary, { backgroundColor: '#FFFFFF' }]
                          : [Styles.borderColorWhite, { backgroundColor: '#FFFFFF6E' }],
                      ]}
                    >
                      <Text
                        style={[
                          Styles.rubicRegualr,
                          Styles.fontSize14,
                          Styles.lineHeight20,
                          isActive ? Styles.colorPrimary : Styles.colorChineseBlack,
                        ]}
                      >
                        {item.label}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </ScrollView>

              {/* Resource cards */}
              <View style={[Styles.marginTop16, Styles.marginBottom40]}>
                {filteredResources.map((item, index) => (
                  <TouchableOpacity
                    key={`${item.id}-${index}`}
                    activeOpacity={CONSTANTS.activeOpacity}
                    onPress={() => _openResource(item)}
                    style={[
                      Styles.borderRadius16,
                      Styles.marginBottom16,
                      {
                        backgroundColor: '#FFFFFF',
                        borderWidth: 1,
                        borderColor: '#EEEEEE',
                        overflow: 'hidden',
                      },
                    ]}
                  >
                    <View
                      style={[
                        Styles.center,
                        {
                          backgroundColor: item.bgColor,
                          height: 130,
                          width: '100%',
                        },
                      ]}
                    >
                      <Image
                        source={Images.investment}
                        resizeMode="contain"
                        style={{ width: '60%', height: '90%' }}
                      />
                    </View>

                    <View style={[Styles.padding16]}>
                      <View
                        style={[
                          {
                            alignSelf: 'flex-start',
                            backgroundColor: '#E6F4F8',
                            borderRadius: 12,
                          },
                          Styles.paddingHorizontal8,
                          Styles.paddingVertical4,
                          Styles.marginBottom8,
                        ]}
                      >
                        <Text
                          style={[
                            Styles.rubikMedium,
                            Styles.fontSize10,
                            Styles.lineHeight16,
                            Styles.colorPrimary,
                          ]}
                        >
                          {item.tag}
                        </Text>
                      </View>

                      <Text
                        style={[
                          Styles.rubikSemibold,
                          Styles.fontSize14,
                          Styles.lineHeight20,
                          Styles.colorCynder,
                        ]}
                      >
                        {item.title}
                      </Text>
                      <Text
                        style={[
                          Styles.rubikRegular,
                          Styles.fontSize12,
                          Styles.lineHeight18,
                          Styles.colorIronSideGrey,
                          Styles.marginTop4,
                        ]}
                      >
                        {item.description}
                      </Text>
                    </View>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          </ScrollView>
        </ImageBackground>
      </View>
    </SafeAreaView>
  );
}

export default ViewTrainingResources;
