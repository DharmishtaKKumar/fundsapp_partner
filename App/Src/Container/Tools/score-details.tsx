/* File : score-details.tsx
 * Description : score details screen
 * Author URI : https://evoqins.com
 * Integrations : @react-navigation/stack,@react-navigation/native,react-native-linear-gradient,react-native-encrypted-storage
 * Version : v1.1
 */

import React, { useState } from 'react';
import { View, StatusBar, ImageBackground, Text, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// manual import
import { Styles, COLORS, CONSTANTS } from '../../../Theme';
import { myEdges } from '../../../Helper/type-models';
import Images from '../../../Assets/Images';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import Icon from '../../../Assets/icon';
import { HealthCard } from '../../Components/Cards';
import LinearGradient from 'react-native-linear-gradient';
import { PrimaryButton } from '../../Components/Buttons';
import { ShareModal } from '../../Components/Modals';

const BREAKDOWN = [
  {
    id: 1,
    name: 'Risk',
    text: 'High risk: 72% Equity',
    desc: 'Suggest reducing equity',
    progress: 40,
  },
  {
    id: 2,
    name: 'Diversification',
    text: 'Low: 2 funds only',
    desc: 'Add hybrid/debt funds to improve balance.',
    progress: 50,
  },
  {
    id: 3,
    name: 'Performance',
    text: 'Client: 9.2% Vs benchmark 12.3%',
    desc: 'Review underperforming funds',
    progress: 60,
  },
];

// Define the parameter types for each screen in the stack
type RootStackParamList = {
  'product-details': undefined;
};

// // Define the navigation prop type
type NavigationType = StackNavigationProp<RootStackParamList>;

export default function ScoreDetails(): React.JSX.Element {
  // navigation variable
  const navigation = useNavigation<NavigationType>();

  // useState variables
  const [shareModal, setShareModal] = useState<boolean>(false);

  // Function - go back
  const _goBack = () => {
    navigation.goBack();
  };

  // Functions - handle share
  const _handleShare = () => {
    setShareModal(true);
  };

  // Functions - close share modal
  const _closeShareModal = () => {
    setShareModal(false);
  };

  // INLINE component - details
  const Details = (props: any) => {
    return (
      <View style={[Styles.marginTop12, props?.end && Styles.alignItemsFlexEnd]}>
        <Text
          style={[
            Styles.rubicRegualr,
            Styles.fontSize12,
            Styles.lineHeight16,
            Styles.colorGraniteGray,
          ]}
        >
          {props?.label}
        </Text>
        <Text
          style={[
            Styles.rubicRegualr,
            Styles.fontSize14,
            Styles.lineHeight20,
            Styles.colorChineseBlack,
            Styles.marginTop6,
          ]}
        >
          {props?.text}
        </Text>
      </View>
    );
  };

  // INLINE component - breakdown card
  const BreakdownCard = (props: any) => {
    return (
      <View
        style={[
          Styles.padding8,
          Styles.backgroundColorWhiteOpacity43,
          Styles.borderRadius16,
          Styles.borderWidth1,
          Styles.borderColorWhite,
        ]}
      >
        <View style={[Styles.rowCenter, Styles.marginBottom4]}>
          <Icon
            name={
              props?.data?.name == 'Risk'
                ? 'caution'
                : props?.data?.name == 'Diversification'
                ? 'pie-chart'
                : 'statistics'
            }
            color={COLORS.CHINESE_BLACK}
            size={CONSTANTS.Width24}
            style={[Styles.margin8, Styles.marginRight16]}
          />
          <Text
            style={[
              Styles.fontSize12,
              Styles.lineHeight16,
              Styles.rubikRegular,
              Styles.colorChineseBlack,
            ]}
          >
            {props?.data?.name}
          </Text>
        </View>
        <Text
          style={[
            Styles.fontSize12,
            Styles.lineHeight16,
            Styles.rubikRegular,
            Styles.colorChineseBlack,
            Styles.marginBottom8,
          ]}
        >
          {props?.data?.text}
        </Text>
        <View
          style={[
            Styles.flexOne,
            Styles.height4,
            Styles.backgroundColorWhiteOpacity43,
            Styles.marginVertical6,
            Styles.borderRadius10,
            Styles.overFlow,
            Styles.marginVertical8,
          ]}
        >
          <LinearGradient
            colors={['#1877F2', '#1877F280']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={[{ width: `${props?.data?.progress}%` }, Styles.height4, Styles.borderRadius10]}
          />
        </View>
        <Text
          style={[
            Styles.fontSize14,
            Styles.lineHeight16,
            Styles.rubikRegular,
            Styles.colorChineseBlack,
            Styles.marginTop8,
          ]}
        >
          {props?.data?.desc}
        </Text>
      </View>
    );
  };

  return (
    <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorPureWhite]} edges={myEdges}>
      {/* status bar */}
      <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.PURE_WHITE} />

      <View style={[Styles.flexOne]}>
        <ImageBackground
          source={Images.bg}
          style={[Styles.fullWidth, Styles.fullHeight, Styles.flexOne]}
        >
          <ScrollView
            style={[Styles.flexOne, Styles.padding16]}
            contentContainerStyle={[Styles.paddingBottom50]}
            keyboardShouldPersistTaps={'always'}
            bounces={false}
            showsVerticalScrollIndicator={false}
            overScrollMode={'never'}
          >
            <View
              style={[
                Styles.justifyFlexStart,
                Styles.rowCenter,
                Styles.marginBottom16,
                Styles.paddingVertical6,
              ]}
            >
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={_goBack}
                hitSlop={{ top: 10, left: 10, right: 10, bottom: 10 }}
                style={[Styles.marginRight8]}
              >
                <Icon
                  name={'arrow-right'}
                  size={CONSTANTS.Width16}
                  color={COLORS.BLACK}
                  style={[Styles.transForm180]}
                />
              </TouchableOpacity>

              <Text
                style={[
                  Styles.fontSize16,
                  Styles.lineHeight20,
                  Styles.rubikRegular,
                  Styles.colorChineseBlack,
                ]}
              >
                Health score details
              </Text>
            </View>

            <View
              style={[
                Styles.padding8,
                Styles.backgroundColorWhiteOpacity43,
                Styles.borderWidth1,
                Styles.borderColorWhite,
                Styles.borderRadius16,
                Styles.marginBottom8,
              ]}
            >
              <View
                style={[
                  Styles.padding12,
                  Styles.backgroundColorWhiteOpacity48,
                  Styles.borderRadius16,
                  Styles.borderWidth1,
                  Styles.borderColorWhite,
                  Styles.rowSpaceCenter,
                  Styles.marginBottom14,
                ]}
              >
                <View style={[Styles.rowCenter]}>
                  <View
                    style={[
                      Styles.heightWidth24,
                      Styles.center,
                      Styles.borderRadius4,
                      Styles.borderColorSoftPeach,
                      Styles.borderWidth1,
                      Styles.marginRight8,
                    ]}
                  >
                    <Icon name="user" color={COLORS.PRIMARY_COLOR} size={CONSTANTS.Width14} />
                  </View>
                  <Text
                    style={[
                      Styles.rubicRegualr,
                      Styles.fontSize12,
                      Styles.lineHeight16,
                      Styles.colorChineseBlack,
                    ]}
                  >
                    Rajesh Kumar
                  </Text>
                </View>
              </View>
              <View style={[Styles.rowSpaceCenter]}>
                <Details label="Portfolio value" text={'₹12.5L'} />
                <Details label="Last updated" text={'04 Aug 2025'} end={true} />
              </View>
            </View>
            <View style={[Styles.marginBottom16]}>
              <HealthCard score="Average" />
            </View>

            <Text
              style={[
                Styles.fontSize12,
                Styles.lineHeight16,
                Styles.rubikRegular,
                Styles.colorChineseBlack,
                Styles.marginBottom8,
              ]}
            >
              Breadown
            </Text>
            {BREAKDOWN?.map((item, index) => {
              return (
                <View style={[Styles.marginBottom8]} key={index}>
                  <BreakdownCard data={item} />
                </View>
              );
            })}
          </ScrollView>
          <View
            style={[
              Styles.position,
              {
                bottom: 0,
                left: 0,
                right: 0,
              },
            ]}
          >
            <View
              style={[
                Styles.padding16,
                Styles.borderTopLeftRadius12,
                Styles.borderTopRightRadius12,
                Styles.backgroundColorWhiteOpacity66,
              ]}
            >
              <PrimaryButton
                is_both={true}
                secLabel="Download as PDF"
                primaryLabel="Share"
                is_regular={true}
                is_margin16={true}
                onPress={_handleShare}
              />
            </View>
          </View>
        </ImageBackground>
        {shareModal && (
          <ShareModal
            show={shareModal}
            link="https://fundsapp/healthscore/12345"
            onClose={_closeShareModal}
          />
        )}
      </View>
    </SafeAreaView>
  );
}
