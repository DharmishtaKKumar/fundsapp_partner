/* File : nfo-details.tsx
 * Description : nfo details screen
 * Author URI : https://evoqins.com
 * Integrations : @react-navigation/stack,@react-navigation/native,react-native-linear-gradient,react-native-encrypted-storage
 * Version : v1.1
 */

import React, { useRef, useState } from 'react';
import {
  View,
  StatusBar,
  ImageBackground,
  Text,
  TouchableOpacity,
  Image,
  ScrollView,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// manual import
import { Styles, COLORS, CONSTANTS } from '../../../Theme';
import { myEdges } from '../../../Helper/type-models';
import Images from '../../../Assets/Images';
import Icon from '../../../Assets/icon';
import Accordion from 'react-native-collapsible/Accordion';
import { PrimaryButton } from '../../Components/Buttons';

const SECTIONS = [
  {
    index: 0,
    title: 'Fund house & Investment objective',
  },
  {
    index: 1,
    title: 'Fund Management',
  },
  {
    index: 2,
    title: 'Minimum investment amount',
  },
  {
    index: 3,
    title: 'Exit load & tax implications',
  },
];

const FUND_MANAGEMENT = [
  {
    name: 'Abhishek Bisen',
    duration: 'Jul 2025- Present',
  },
  {
    name: 'Rohit Tandon',
    duration: 'Jul 2025- Present',
  },
];

const NfoDetails: React.FC = () => {
  const scrollRef = useRef<ScrollView>(null);
  const [activeSections, setActiveSections] = useState<any>([]);

  // Function - handle section accordion
  const _handleAccordion = (index: number, is_active: boolean) => {
    if (is_active == false) {
      setActiveSections([index]);
      const height = Dimensions.get('window').height;
      const scroll_height = height * 2;
      // programmatically scrolling the scroll view to avoid flickering
      scrollRef.current.scrollTo({ y: scroll_height, animated: true });
    } else {
      setActiveSections([]);
    }
  };

  // Function - render section header
  const _renderHeader = (content: any, index: number, is_active: boolean, section: any) => {
    const isLastItem = index === section?.length - 1;
    return (
      <TouchableOpacity
        activeOpacity={0.8}
        style={[Styles.flexOne]}
        onPress={() => _handleAccordion(index, is_active)}
      >
        <View
          style={[
            Styles.rowSpaceCenter,
            !isLastItem && !is_active && Styles.borderBottomWidth1,
            !isLastItem && !is_active && Styles.borderColorLightishSilver,
          ]}
        >
          <View style={[Styles.marginVertical12]}>
            <Text
              style={[
                Styles.rubicRegualr,
                Styles.colorChineseBlack,
                Styles.fontSize16,
                Styles.lineHeight24,
              ]}
            >
              {content.title}
            </Text>
          </View>
          <Icon
            name="arrow"
            size={CONSTANTS.Width16}
            color={COLORS.PURE_BLACK}
            style={is_active ? Styles.transForm180 : null}
          />
        </View>
      </TouchableOpacity>
    );
  };

  // Function - render section content
  const _renderContent = (content: any, index: number, is_active: boolean, sections: any) => {
    const isLastItem = index === sections?.length - 1;
    return (
      <View
        style={[
          !isLastItem && Styles.borderBottomWidth1,
          !isLastItem && Styles.borderColorLightishSilver,
          Styles.paddingBottom24,
        ]}
      >
        {index == 0 ? (
          <View>
            <View style={[Styles.marginBottom16]}>
              <Text
                style={[
                  Styles.rubicRegualr,
                  Styles.colorGraniteGray,
                  Styles.fontSize12,
                  Styles.lineHeight16,
                ]}
              >
                Rank (total assets)
              </Text>
              <Text
                style={[
                  Styles.rubicRegualr,
                  Styles.colorChineseBlack,
                  Styles.fontSize16,
                  Styles.lineHeight20,
                  Styles.marginTop4,
                ]}
              >
                #5 in India
              </Text>
            </View>
            <View style={[Styles.marginBottom16]}>
              <Text
                style={[
                  Styles.rubicRegualr,
                  Styles.colorGraniteGray,
                  Styles.fontSize12,
                  Styles.lineHeight16,
                ]}
              >
                Total assets under management
              </Text>
              <Text
                style={[
                  Styles.rubicRegualr,
                  Styles.colorChineseBlack,
                  Styles.fontSize16,
                  Styles.lineHeight20,
                  Styles.marginTop4,
                ]}
              >
                ₹5,41,199 Crores
              </Text>
            </View>
            <View style={[Styles.marginBottom16]}>
              <Text
                style={[
                  Styles.rubicRegualr,
                  Styles.colorGraniteGray,
                  Styles.fontSize12,
                  Styles.lineHeight16,
                ]}
              >
                Date of Incorporation
              </Text>
              <Text
                style={[
                  Styles.rubicRegualr,
                  Styles.colorChineseBlack,
                  Styles.fontSize16,
                  Styles.lineHeight20,
                  Styles.marginTop4,
                ]}
              >
                05 Aug 1994
              </Text>
            </View>
            <View>
              <Text
                style={[
                  Styles.rubicRegualr,
                  Styles.colorGraniteGray,
                  Styles.fontSize12,
                  Styles.lineHeight16,
                ]}
              >
                Investment objective
              </Text>
              <Text
                style={[
                  Styles.rubicRegualr,
                  Styles.colorChineseBlack,
                  Styles.fontSize12,
                  Styles.lineHeight16,
                  Styles.marginTop4,
                ]}
              >
                The scheme seek to generate long term capital appreciation by investing
                predominantly in equity and equity related securities selected based on momentum
                theme, following an in-house model i.e. enhanced earnings factor model.
              </Text>
            </View>
          </View>
        ) : index == 1 ? (
          <View>
            {FUND_MANAGEMENT?.map((item, index) => {
              const isLastItem = index === FUND_MANAGEMENT.length - 1;
              return (
                <View key={index}>
                  <View style={[!isLastItem && Styles.marginBottom16, Styles.rowSpaceCenter]}>
                    <View>
                      <Text
                        style={[
                          Styles.rubicRegualr,
                          Styles.colorChineseBlack,
                          Styles.fontSize14,
                          Styles.lineHeight20,
                        ]}
                      >
                        {item?.name}
                      </Text>
                      <Text
                        style={[
                          Styles.rubicRegualr,
                          Styles.colorGraniteGray,
                          Styles.fontSize12,
                          Styles.lineHeight16,
                          Styles.marginTop4,
                        ]}
                      >
                        {item?.duration}
                      </Text>
                    </View>
                    <TouchableOpacity>
                      <Text
                        style={[
                          Styles.rubicMedium,
                          Styles.fontSize12,
                          Styles.lineHeight20,
                          Styles.colorPrimary,
                          Styles.borderBottomWidth1,
                          Styles.borderBottomColorPrimary,
                          Styles.dottedBorder,
                        ]}
                      >
                        View details
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
              );
            })}
          </View>
        ) : index == 2 ? (
          <View>
            <View style={[Styles.marginBottom16]}>
              <Text
                style={[
                  Styles.rubicRegualr,
                  Styles.colorGraniteGray,
                  Styles.fontSize12,
                  Styles.lineHeight16,
                ]}
              >
                Minimum for SIP
              </Text>
              <Text
                style={[
                  Styles.rubicRegualr,
                  Styles.colorChineseBlack,
                  Styles.fontSize14,
                  Styles.lineHeight20,
                  Styles.marginTop4,
                ]}
              >
                ₹500
              </Text>
            </View>
            <View style={[Styles.marginBottom16]}>
              <Text
                style={[
                  Styles.rubicRegualr,
                  Styles.colorGraniteGray,
                  Styles.fontSize12,
                  Styles.lineHeight16,
                ]}
              >
                Minimum for 1st investment
              </Text>
              <Text
                style={[
                  Styles.rubicRegualr,
                  Styles.colorChineseBlack,
                  Styles.fontSize14,
                  Styles.lineHeight20,
                  Styles.marginTop4,
                ]}
              >
                ₹5,000
              </Text>
            </View>
            <View>
              <Text
                style={[
                  Styles.rubicRegualr,
                  Styles.colorGraniteGray,
                  Styles.fontSize12,
                  Styles.lineHeight16,
                ]}
              >
                Minimum for 2nd investment onwardsMinimum for 1st investment
              </Text>
              <Text
                style={[
                  Styles.rubicRegualr,
                  Styles.colorChineseBlack,
                  Styles.fontSize14,
                  Styles.lineHeight20,
                  Styles.marginTop4,
                ]}
              >
                ₹5,000
              </Text>
            </View>
          </View>
        ) : (
          <View>
            <View style={[Styles.marginBottom16]}>
              <Text
                style={[
                  Styles.rubicRegualr,
                  Styles.colorGraniteGray,
                  Styles.fontSize12,
                  Styles.lineHeight16,
                ]}
              >
                Exit load
              </Text>
              <Text
                style={[
                  Styles.rubicRegualr,
                  Styles.colorChineseBlack,
                  Styles.fontSize14,
                  Styles.lineHeight20,
                  Styles.marginTop4,
                ]}
              >
                Exit load of 0.50% if redeemed within 90 days
              </Text>
            </View>
            <View style={[Styles.marginBottom16]}>
              <Text
                style={[
                  Styles.rubicRegualr,
                  Styles.colorGraniteGray,
                  Styles.fontSize12,
                  Styles.lineHeight16,
                ]}
              >
                Stamp duty on investment
              </Text>
              <Text
                style={[
                  Styles.rubicRegualr,
                  Styles.colorChineseBlack,
                  Styles.fontSize14,
                  Styles.lineHeight20,
                  Styles.marginTop4,
                ]}
              >
                0.05%{' '}
                <Text style={[Styles.fontSize10, Styles.colorGraniteGray]}>(from 1 July 2020)</Text>
              </Text>
            </View>
            <View>
              <Text
                style={[
                  Styles.rubicRegualr,
                  Styles.colorGraniteGray,
                  Styles.fontSize12,
                  Styles.lineHeight16,
                ]}
              >
                Tax implications
              </Text>
              <Text
                style={[
                  Styles.rubicRegualr,
                  Styles.colorChineseBlack,
                  Styles.fontSize14,
                  Styles.lineHeight20,
                  Styles.marginTop4,
                ]}
              >
                NA
              </Text>
            </View>
          </View>
        )}
      </View>
    );
  };

  return (
    <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorPureWhite]} edges={myEdges}>
      <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.PURE_WHITE} />
      <View style={[Styles.flexOne]}>
        <ImageBackground source={Images.bg} style={[Styles.fullWidth, Styles.fullHeight]}>
          <ScrollView
            ref={scrollRef}
            style={[Styles.flexOne, Styles.paddingHorizontal16]}
            showsVerticalScrollIndicator={false}
            overScrollMode="never"
            keyboardShouldPersistTaps={'always'}
            bounces={false}
          >
            <TouchableOpacity
              activeOpacity={CONSTANTS.activeOpacity}
              // onPress={}
              hitSlop={{ top: 10, left: 10, right: 10, bottom: 10 }}
              style={[
                Styles.marginRight8,
                Styles.alignSelfFlexStart,
                Styles.padding8,
                Styles.marginTop16,
              ]}
            >
              <Icon
                name="arrow-right"
                size={CONSTANTS.Width16}
                color={COLORS.BLACK}
                style={[Styles.transForm180]}
              />
            </TouchableOpacity>
            <Image source={Images.kotak} style={[Styles.heightWidth32, Styles.marginVertical8]} />
            <Text
              style={[
                Styles.colorChineseBlack,
                Styles.rubicMedium,
                Styles.fontSize12,
                Styles.lineHeight16,
              ]}
            >
              Kotak Active Momentum Fund Direct Growth
            </Text>
            <Text
              style={[
                Styles.colorGraniteGray,
                Styles.rubicLight,
                Styles.fontSize12,
                Styles.lineHeight16,
              ]}
            >
              Very high risk
            </Text>
            <View
              style={[
                Styles.marginTop18,
                Styles.paddingBottom24,
                Styles.borderBottomWidth1,
                Styles.borderColorLightishSilver,
                Styles.marginBottom4,
              ]}
            >
              <View style={[Styles.rowSpaceCenter]}>
                <View style={[Styles.alignItemsFlexStart]}>
                  <Text
                    style={[
                      Styles.colorGraniteGray,
                      Styles.rubicRegualr,
                      Styles.fontSize12,
                      Styles.lineHeight16,
                    ]}
                  >
                    Launch Date
                  </Text>
                  <Text
                    style={[
                      Styles.colorChineseBlack,
                      Styles.rubicRegualr,
                      Styles.fontSize14,
                      Styles.lineHeight20,
                      Styles.marginTop6,
                    ]}
                  >
                    29 Jul 2025
                  </Text>
                </View>
                <View style={[Styles.alignItemsFlexEnd]}>
                  <Text
                    style={[
                      Styles.colorGraniteGray,
                      Styles.rubicRegualr,
                      Styles.fontSize12,
                      Styles.lineHeight16,
                    ]}
                  >
                    End Date
                  </Text>
                  <Text
                    style={[
                      Styles.colorChineseBlack,
                      Styles.rubicRegualr,
                      Styles.fontSize14,
                      Styles.lineHeight20,
                      Styles.marginTop6,
                    ]}
                  >
                    12 Aug 2025
                  </Text>
                </View>
              </View>
              <View style={[Styles.marginTop16, Styles.rowSpaceCenter]}>
                <View style={[Styles.alignItemsFlexStart]}>
                  <Text
                    style={[
                      Styles.colorGraniteGray,
                      Styles.rubicRegualr,
                      Styles.fontSize12,
                      Styles.lineHeight16,
                    ]}
                  >
                    Allotment date
                  </Text>
                  <Text
                    style={[
                      Styles.colorChineseBlack,
                      Styles.rubicRegualr,
                      Styles.fontSize14,
                      Styles.lineHeight20,
                      Styles.marginTop6,
                    ]}
                  >
                    20 Aug 2025
                  </Text>
                </View>
                <View style={[Styles.alignItemsFlexEnd]}>
                  <Text
                    style={[
                      Styles.colorGraniteGray,
                      Styles.rubicRegualr,
                      Styles.fontSize12,
                      Styles.lineHeight16,
                    ]}
                  >
                    NAV
                  </Text>
                  <Text
                    style={[
                      Styles.colorChineseBlack,
                      Styles.rubicRegualr,
                      Styles.fontSize14,
                      Styles.lineHeight20,
                      Styles.marginTop6,
                    ]}
                  >
                    ₹10.00
                  </Text>
                </View>
              </View>
            </View>
            <Accordion
              activeSections={activeSections}
              sections={SECTIONS}
              initialNumToRender={10}
              touchableProps={{ activeOpacity: 0.8 }}
              renderHeader={_renderHeader}
              renderContent={_renderContent}
            />
          </ScrollView>
          <View
            style={[
              Styles.paddingVertical24,
              Styles.backgroundColorPureWhite,
              Styles.paddingHorizontal16,
              Styles.borderTopLeftRadius12,
              Styles.borderTopRightRadius12,
            ]}
          >
            <PrimaryButton
              type={3}
              loading={false}
              disabled={false}
              card={false}
              label="Share with client"
            />
          </View>
        </ImageBackground>
      </View>
    </SafeAreaView>
  );
};

export default NfoDetails;
