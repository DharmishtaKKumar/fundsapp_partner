/* File : previous-risk-profile.tsx
 * Description : Previous risk profile screen (profile selector, score, assessment details)
 * Version : v1.0
 */

import React, { useState } from 'react';
import { View, StatusBar, ScrollView, ImageBackground, Text, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';

import { Styles, COLORS, CONSTANTS } from '../../../Theme';
import { myEdges } from '../../../Helper/type-models';
import { scaleWidth } from '../../../Helper/responsive';
import Images from '../../../Assets/Images';
import Icon from '../../../Assets/icon';

const PROFILES = [
  { key: 'profile1', label: 'Profile 1' },
  { key: 'profile2', label: 'Profile 2' },
  { key: 'profile3', label: 'Profile 3' },
];

type RiskProfileData = {
  score: number;
  category: string;
  chart: any;
  answers: { question: string; answer: string }[];
};

const PROFILE_DATA: Record<string, RiskProfileData> = {
  profile1: {
    score: 7,
    category: 'Moderate',
    chart: Images.rp_chart7,
    answers: [
      { question: 'How experienced are you with investing?', answer: 'New to investing' },
      {
        question: 'How comfortable are you with risk for higher returns?',
        answer: 'Low risk',
      },
      {
        question: 'How many people rely on you for financial support?',
        answer: '2 to 4 people',
      },
    ],
  },
  profile2: {
    score: 5,
    category: 'Moderate',
    chart: Images.rp_chart5,
    answers: [
      {
        question: 'How experienced are you with investing?',
        answer: 'Some experience (1 to 3 years)',
      },
      {
        question: 'How comfortable are you with risk for higher returns?',
        answer: 'Moderate risk',
      },
      {
        question: 'How many people rely on you for financial support?',
        answer: '1 person',
      },
    ],
  },
  profile3: {
    score: 3,
    category: 'Moderate',
    chart: Images.rp_chart3,
    answers: [
      {
        question: 'How experienced are you with investing?',
        answer: 'Experienced (3+ years)',
      },
      {
        question: 'How comfortable are you with risk for higher returns?',
        answer: 'High risk',
      },
      {
        question: 'How many people rely on you for financial support?',
        answer: 'No one',
      },
    ],
  },
};

function PreviousRiskProfile(): React.JSX.Element {
  const navigation = useNavigation();
  const [activeProfile, setActiveProfile] = useState('profile1');

  const data = PROFILE_DATA[activeProfile];

  const _goBack = () => navigation.goBack();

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
              {/* Header: back | Previous risk profile */}
              <View style={[Styles.rowCenter, Styles.alignItemsCenter]}>
                <TouchableOpacity
                  activeOpacity={CONSTANTS.activeOpacity}
                  onPress={_goBack}
                  hitSlop={{ top: 10, left: 10, right: 10, bottom: 10 }}
                  style={Styles.marginRight8}
                >
                  <Icon name="arrow-left" size={CONSTANTS.Width24} color={COLORS.BLACK} />
                </TouchableOpacity>
                <Text
                  style={[
                    Styles.fontSize14,
                    Styles.lineHeight20,
                    Styles.rubikMedium,
                    Styles.colorCynder,
                  ]}
                >
                  Previous risk profile
                </Text>
              </View>

              {/* Profile selector pills */}
              <View style={[Styles.rowCenter, Styles.marginTop24]}>
                {PROFILES.map((profile, index) => {
                  const isActive = activeProfile === profile.key;
                  return (
                    <TouchableOpacity
                      key={profile.key}
                      activeOpacity={CONSTANTS.activeOpacity}
                      onPress={() => setActiveProfile(profile.key)}
                      style={[
                        Styles.paddingHorizontal20,
                        Styles.paddingVertical10,
                        Styles.borderRadius32,
                        Styles.borderWidth2,
                        index !== PROFILES.length - 1 && Styles.marginRight8,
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
                        {profile.label}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>

              {/* Investment score chart card */}
              <View style={[Styles.center, Styles.marginTop24]}>
                <ImageBackground
                  source={data.chart}
                  resizeMode="contain"
                  style={[
                    Styles.riskProfileImage,
                    Styles.spaceBetween,
                    Styles.padding16,
                    Styles.borderRadius32,
                    {
                      backgroundColor: 'rgba(255, 255, 255, 0.43)',
                      borderWidth: scaleWidth(1),
                      borderColor: 'white',
                    },
                  ]}
                >
                  <View style={[Styles.center]}>
                    <Text style={[Styles.rubicRegualr, Styles.fontSize16, { color: '#151515' }]}>
                      Investment Score
                    </Text>
                  </View>

                  <View style={[Styles.center]}>
                    <Text
                      style={[Styles.rubicMedium, { color: '#151515', fontSize: scaleWidth(40) }]}
                    >
                      {data.score < 10 ? `0${data.score}` : data.score}
                    </Text>
                    <Text
                      style={[
                        Styles.RubicBold,
                        { color: '#F76900', marginRight: 4 },
                        Styles.fontSize24,
                      ]}
                    >
                      {data.category}
                    </Text>
                  </View>
                </ImageBackground>
              </View>

              {/* Risk assessment details */}
              <Text
                style={[
                  Styles.rubikMedium,
                  Styles.fontSize16,
                  Styles.lineHeight24,
                  Styles.colorCynder,
                  Styles.marginTop24,
                ]}
              >
                Risk assessment details
              </Text>
              <View
                style={[
                  Styles.marginTop12,
                  Styles.padding16,
                  Styles.borderRadius16,
                  Styles.marginBottom40,
                  {
                    backgroundColor: 'rgba(235, 235, 245, 0.35)',
                    borderWidth: 1,
                    borderColor: '#EEEEEE',
                  },
                ]}
              >
                {data.answers.map((item, index) => (
                  <View
                    key={item.question}
                    style={[
                      Styles.paddingVertical12,
                      index !== data.answers.length - 1 && {
                        borderBottomWidth: 1,
                        borderBottomColor: '#EEEEEE',
                      },
                    ]}
                  >
                    <Text
                      style={[
                        Styles.rubikRegular,
                        Styles.fontSize12,
                        Styles.lineHeight16,
                        Styles.colorIronSideGrey,
                      ]}
                    >
                      {item.question}
                    </Text>
                    <Text
                      style={[
                        Styles.rubikMedium,
                        Styles.fontSize14,
                        Styles.lineHeight20,
                        Styles.colorCynder,
                        Styles.marginTop4,
                      ]}
                    >
                      {item.answer}
                    </Text>
                  </View>
                ))}
              </View>
            </View>
          </ScrollView>
        </ImageBackground>
      </View>
    </SafeAreaView>
  );
}

export default PreviousRiskProfile;
