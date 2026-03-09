/* File : goals.tsx
 * Description : goals tab
 * Author URI : https://evoqins.com
 * Integrations : @react-navigation/stack,@react-navigation/native,react-native-linear-gradient,react-native-encrypted-storage
 * Version : v1.1
 */

import React, { useState } from 'react';
import {
  View,
  StatusBar,
  ScrollView,
  ImageBackground,
  Text,
  Image,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// manual import
import { Styles, COLORS, CONSTANTS } from '../../../Theme';
import { myEdges } from '../../../Helper/type-models';
import Images from '../../../Assets/Images';
import Icon from '../../../Assets/icon';
import { PlanDetailModal } from '../../Components/Modals';
import { useNavigation } from '@react-navigation/native';

type PlanItem = {
  id: number;
  name: string;
  amount: string;
};

const PLAN_DETAILS = [
  { id: 1, name: 'New House', amount: '₹27.58 Lac by 2034' },
  { id: 3, name: 'Kids Education', amount: '₹50 Lac by 2040' },
];
const GOALS = [
  {
    id: 1,
    image: Images.new_house,
    name: 'Dream House',
  },
  {
    id: 2,
    image: Images.retire,
    name: 'Retire Early',
  },
  {
    id: 3,
    image: Images.kids_education,
    name: 'Kids Education',
  },
  {
    id: 4,
    image: Images.emergency,
    name: 'Save for Emergency',
  },
  {
    id: 5,
    image: Images.custom,
    name: 'Create Custom',
  },
];

export default function Goals(): React.JSX.Element {
  // navigation variable
  const navigation = useNavigation<NavigationType>();

  const [morePlanDetailStatus, setMorePlanDetailStatus] = useState<boolean>(false);
  const [planDetails, setPlanDetails] = useState<any | null>(PLAN_DETAILS);

  //Function to close the plan detail
  const _handlePlanClose = (id: number) => {
    setPlanDetails((prev) => prev.filter((item) => item.id !== id));
  };

  const _handleModalClose = () => {
    setMorePlanDetailStatus(false);
  };

  //handle more plan detail
  const _handleMorePlanDetail = () => {
    setMorePlanDetailStatus(true);
  };

  //Function to handle the goal detail
  const _handleGoalDetail = (id: number) => {
    const goal_data = GOALS.filter((item) => item.id == id);
    navigation.navigate('goal-detail', { data: goal_data });
  };

  const _goToPlanDetails = (plan: PlanItem) => {
    const goal_data = GOALS.filter((item) => item.id == plan.id);
    setMorePlanDetailStatus(false);
    navigation.navigate('goal-detail', {
      data: goal_data,
      continue_plan: true,
    });
  };

  // Inline component - plan detail card
  const PlanDetails = () => {
    return (
      <View style={[Styles.paddingTop16]}>
        <View
          style={[
            Styles.backgroundColorWhiteOpacity30,
            Styles.borderRadius32,
            Styles.padding16,
            { borderColor: '#FFFFFF', borderWidth: 2 },
          ]}
        >
          <Text
            style={[
              Styles.fontSize14,
              Styles.lineHeight20,
              Styles.rubikRegular,
              Styles.colorCynder,
            ]}
          >
            Continue Planning Your Goal...
          </Text>
          <View
            style={[
              Styles.marginTop16,
              Styles.borderWidth2,
              Styles.borderColorWhite,
              Styles.padding8,
              Styles.borderRadius16,
            ]}
          >
            <View style={[Styles.rowCenter, Styles.alignItemsCenter]}>
              <View
                style={[
                  Styles.heightWidth14,
                  Styles.borderRadius16,
                  Styles.backgroundColorPrimary,
                  Styles.marginRight4,
                ]}
              >
                <Icon
                  name={'check-mark'}
                  size={CONSTANTS.Width14}
                  color={COLORS.PURE_WHITE}
                  style={[Styles.marginRight4]}
                />
              </View>

              <Text
                style={[
                  Styles.fontSize10,
                  Styles.lineHeight14,
                  Styles.rubikRegular,
                  Styles.colorPrimary,
                ]}
              >
                Continue investing in your life goals
              </Text>
            </View>

            <View style={[Styles.row, Styles.spaceBetween, Styles.paddingTop12]}>
              <View style={[Styles.width132]}>
                <Text
                  style={[
                    Styles.fontSize12,
                    Styles.lineHeight16,
                    Styles.rubikRegular,
                    Styles.colorCynder,
                  ]}
                >
                  New House
                </Text>
                <Text
                  style={[
                    Styles.fontSize14,
                    Styles.lineHeight20,
                    Styles.rubikMedium,
                    Styles.colorSeaGreen,
                  ]}
                >
                  ₹27.58 Lac by 2034
                </Text>
              </View>
              <View style={[Styles.rowCenter]}>
                <TouchableOpacity
                  activeOpacity={CONSTANTS.activeOpacity}
                  style={[
                    Styles.backgroundColorsDarkPrimary,
                    Styles.paddingHorizontal12,
                    Styles.paddingVertical9,
                    Styles.borderRadius40,
                  ]}
                  onPress={() => _goToPlanDetails(GOALS[0])}
                >
                  <Text
                    style={[
                      Styles.fontSize12,
                      Styles.lineHeight14,
                      Styles.rubikRegular,
                      Styles.colorPureWhite,
                    ]}
                  >
                    Plan Details
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  activeOpacity={CONSTANTS.activeOpacity}
                  style={[Styles.marginLeft4]}
                  onPress={() => _handlePlanClose()}
                >
                  <Icon
                    name={'close'}
                    size={CONSTANTS.Width24}
                    color={COLORS.DARK_PRIMARY}
                    style={[Styles.marginRight4]}
                  />
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>
        <TouchableOpacity
          activeOpacity={CONSTANTS.activeOpacity}
          onPress={() => _handleMorePlanDetail()}
          style={[
            Styles.marginTopMinus12,
            Styles.alignSelfCenter,
            Styles.alignItemsCenter,
            Styles.borderWidth2,
            Styles.backgroundColorLightLavendar_OPACITY30,
            Styles.borderRadius16,
            Styles.borderColorPrimary,
            Styles.paddingHorizontal12,
            Styles.paddingVertical2,
          ]}
        >
          <Text
            style={[
              Styles.fontSize10,
              Styles.lineHeight18,
              Styles.rubikRegular,
              Styles.colorCynder,
              Styles.center,
              Styles.textAlignCenter,
            ]}
          >
            +{planDetails.length - 1} More
          </Text>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorPureWhite]} edges={myEdges}>
      {/* status bar */}
      <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.PURE_WHITE} />

      <View style={[Styles.flexOne]}>
        <ImageBackground source={Images.bg} style={[Styles.fullWidth, Styles.fullHeight]}>
          <ScrollView
            style={[Styles.flexOne]}
            keyboardShouldPersistTaps={'always'}
            bounces={false}
            showsVerticalScrollIndicator={false}
            overScrollMode={'never'}
          >
            <View style={[Styles.padding16]}>
              <Text
                style={[
                  Styles.fontSize16,
                  Styles.lineHeight32,
                  Styles.rubikRegular,
                  Styles.colorCynder,
                ]}
              >
                Plan your Goal
              </Text>

              {planDetails.length != 0 && <PlanDetails />}

              <View style={[Styles.marginTop32]}>
                <Text
                  style={[
                    Styles.fontSize14,
                    Styles.lineHeight20,
                    Styles.rubikRegular,
                    Styles.colorCynder,
                  ]}
                >
                  Pick The Goal You Want To Plan For
                </Text>

                <FlatList
                  data={GOALS}
                  bounces={false}
                  overScrollMode={'never'}
                  keyboardShouldPersistTaps="always"
                  showsVerticalScrollIndicator={false}
                  numColumns={2}
                  contentContainerStyle={[Styles.marginTop16]}
                  keyExtractor={(item, i) => `key-${i}`}
                  renderItem={({ item, index }) => {
                    const is_left = index % 2 === 0;
                    return (
                      <TouchableOpacity
                        activeOpacity={CONSTANTS.activeOpacity}
                        style={[
                          Styles.flexOne,
                          Styles.rowCenter,
                          Styles.padding8,
                          // Styles.backgroundColorBlack,
                          Styles.backgroundColorWhiteOpacity30,
                          Styles.borderRadius16,
                          Styles.borderWidth2,
                          Styles.borderColorWhite,
                          Styles.marginBottom10,
                          {
                            flexBasis: '48%',
                            flexGrow: 0,
                            borderWidth: 2,
                            borderColor: 'white',
                          },
                          !is_left && [Styles.marginLeft8],
                        ]}
                        onPress={() => _handleGoalDetail(item.id)}
                      >
                        <Image
                          source={item.image}
                          resizeMode={'contain'}
                          style={[Styles.Width44, Styles.height46, Styles.marginRight6]}
                        />

                        <Text
                          style={[
                            Styles.rubicRegualr,
                            Styles.fontSize14,
                            Styles.lineHeight20,
                            Styles.colorCynder,
                            Styles.Width76,
                          ]}
                        >
                          {item.name}
                        </Text>
                      </TouchableOpacity>
                    );
                  }}
                />
              </View>
            </View>
          </ScrollView>
        </ImageBackground>
      </View>

      {morePlanDetailStatus && planDetails.length != 0 && (
        <PlanDetailModal
          show={morePlanDetailStatus}
          onClose={_handleModalClose}
          onClosePlan={(id) => _handlePlanClose(id)}
          onPressPlanDetail={(plan) => {
            _goToPlanDetails(plan);
          }}
          data={planDetails}
        />
      )}
    </SafeAreaView>
  );
}
