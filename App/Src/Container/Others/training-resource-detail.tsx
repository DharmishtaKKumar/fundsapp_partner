/* File : training-resource-detail.tsx
 * Description : Detail/article view for a training resource
 * Version : v1.0
 */

import React from 'react';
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
import { useNavigation, useRoute } from '@react-navigation/native';

import { Styles, COLORS, CONSTANTS } from '../../../Theme';
import { myEdges } from '../../../Helper/type-models';
import Images from '../../../Assets/Images';
import Icon from '../../../Assets/icon';

type Resource = {
  id: number;
  category: string;
  tag: string;
  title: string;
  description: string;
  bgColor: string;
};

const FALLBACK_RESOURCE: Resource = {
  id: 1,
  category: 'investment',
  tag: 'INVESTMENT',
  title: 'Invest like professional',
  description: 'Explore funds aligned with your goals.',
  bgColor: '#E6F4E6',
};

const SECTIONS = [
  {
    heading: 'Invest Like a Professional',
    paragraph:
      'You don’t need to be a market expert to make smart investment decisions. With today’s digital tools and curated fund strategies, investing like a professional is easier than ever — and more accessible.',
  },
  {
    heading: 'Why Professional-Style Investing Works',
    paragraph:
      'Professionals don’t rely on luck. They follow a goal-based, diversified, and disciplined approach. Now, you can do the same — without spreadsheets, jargon, or guesswork.',
  },
];

const HOW_BULLETS = [
  'Instead of chasing returns, start with your goals — be it buying a house, saving for your child’s future, or building a retirement corpus. You’ll find curated fund options that match your timelines and risk appetite.',
  'No more getting lost in endless fund lists. We’ve handpicked high-quality mutual funds that professionals themselves trust — based on consistent performance, risk metrics, and growth potential.',
  'Set up SIPs, track progress, and rebalance portfolios — all with just a few clicks. You get automation with control, just like a pro.',
];

const FINAL_THOUGHTS =
  'You don’t need a finance degree or a stock market hotline to grow your wealth. With the right tools and guidance, anyone can invest like a professional — and stay on track toward their financial goals.';

function TrainingResourceDetail(): React.JSX.Element {
  const navigation = useNavigation();
  const route = useRoute<any>();
  const resource: Resource = route.params?.resource ?? FALLBACK_RESOURCE;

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
              {/* Back arrow */}
              <TouchableOpacity
                activeOpacity={CONSTANTS.activeOpacity}
                onPress={_goBack}
                hitSlop={{ top: 10, left: 10, right: 10, bottom: 10 }}
                style={Styles.marginBottom16}
              >
                <Icon name="arrow-left" size={CONSTANTS.Width24} color={COLORS.BLACK} />
              </TouchableOpacity>

              {/* Hero card */}
              <View
                style={[
                  Styles.borderRadius16,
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
                      backgroundColor: resource.bgColor,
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
                      {resource.tag}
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
                    {resource.title}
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
                    {resource.description}
                  </Text>
                </View>
              </View>

              {/* Article body */}
              <View style={[Styles.marginTop24, Styles.marginBottom40]}>
                {SECTIONS.map((section) => (
                  <View key={section.heading} style={[Styles.marginBottom20]}>
                    <Text
                      style={[
                        Styles.rubikSemibold,
                        Styles.fontSize16,
                        Styles.lineHeight24,
                        Styles.colorCynder,
                        Styles.marginBottom8,
                      ]}
                    >
                      {section.heading}
                    </Text>
                    <Text
                      style={[
                        Styles.rubikRegular,
                        Styles.fontSize12,
                        Styles.lineHeight18,
                        Styles.colorIronSideGrey,
                      ]}
                    >
                      {section.paragraph}
                    </Text>
                  </View>
                ))}

                <Text
                  style={[
                    Styles.rubikSemibold,
                    Styles.fontSize16,
                    Styles.lineHeight24,
                    Styles.colorCynder,
                    Styles.marginBottom8,
                  ]}
                >
                  Here&rsquo;s How You Can Invest Like a Pro
                </Text>
                {HOW_BULLETS.map((bullet, idx) => (
                  <View
                    key={`bullet-${idx}`}
                    style={[Styles.row, Styles.marginBottom12, { alignItems: 'flex-start' }]}
                  >
                    <Text
                      style={[
                        Styles.rubikRegular,
                        Styles.fontSize12,
                        Styles.lineHeight18,
                        Styles.colorIronSideGrey,
                        Styles.marginRight8,
                      ]}
                    >
                      {'•'}
                    </Text>
                    <Text
                      style={[
                        Styles.rubikRegular,
                        Styles.fontSize12,
                        Styles.lineHeight18,
                        Styles.colorIronSideGrey,
                        Styles.flexOne,
                      ]}
                    >
                      {bullet}
                    </Text>
                  </View>
                ))}

                <Text
                  style={[
                    Styles.rubikSemibold,
                    Styles.fontSize16,
                    Styles.lineHeight24,
                    Styles.colorCynder,
                    Styles.marginTop16,
                    Styles.marginBottom8,
                  ]}
                >
                  Final Thoughts
                </Text>
                <Text
                  style={[
                    Styles.rubikRegular,
                    Styles.fontSize12,
                    Styles.lineHeight18,
                    Styles.colorIronSideGrey,
                  ]}
                >
                  {FINAL_THOUGHTS}
                </Text>
              </View>
            </View>
          </ScrollView>
        </ImageBackground>
      </View>
    </SafeAreaView>
  );
}

export default TrainingResourceDetail;
