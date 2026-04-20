/* File :kyc-steps.tsx
 * Description : kyc step
 * Author URI : https://evoqins.com
 * Integrations : @react-navigation/stack,@react-navigation/native,react-native-linear-gradient,react-native-encrypted-storage
 * Version : v1.1
 */

import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, StatusBar, TouchableOpacity, ImageBackground } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, CONSTANTS, Styles } from '../../../Theme';
import Images from '../../../Assets/Images';
import { myEdges } from '../../../Helper/type-models';
import Icon from '../../../Assets/icon';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { PrimaryButton } from '../../Components/Buttons';
import { _formatDate } from '../../../Helper/converter';

// define types
type RootStackParamList = Record<string, undefined>;

// Define the type for component props
type KycStepsProps = {
  current_step?: number;
};
// Define the navigation prop type
type NavigationType = StackNavigationProp<RootStackParamList>;

const STEPS = [
  {
    id: 1,
    name: 'Identity verified',
    value: 'Aarav Krykl',
  },
  {
    id: 2,
    name: 'Verify address using DigiLocker',
    value: 'Verify and add your address',
  },
  {
    id: 3,
    name: 'Verify and link your bank',
    value: 'Link via UPI and Bank details',
  },
  {
    id: 4,
    name: 'E-sign document',
    value: 'Verify and add your address',
  },
];

// const KYC_STEPS = [
//   {
//     id: 1,
//     name: 'Identity verified',
//     value: 'Aarav Krykl',
//   },
//   {
//     id: 2,
//     name: 'Enter personal details',
//     value: 'Occupation, Income source & more',
//   },
//   {
//     id: 3,
//     name: 'Verify and link your bank',
//     value: 'Link via UPI and Bank details',
//   },
//   {
//     id: 4,
//     name: 'Verify and link nominee',
//     value: 'Add a nominee to your account',
//   },
//   {
//     id: 5,
//     name: 'Verify and link address',
//     value: 'Verify and add your address',
//   },
// ];
// const NON_KYC_STEPS = [
//   {
//     id: 1,
//     name: 'Identity verified',
//     value: 'Aarav Krykl',
//   },
//   {
//     id: 2,
//     name: 'Enter personal details',
//     value: 'Occupation, Income source & more',
//   },
//   {
//     id: 3,
//     name: 'Verify and link your bank',
//     value: 'Link via UPI and Bank details',
//   },
//   {
//     id: 4,
//     name: 'Verify and link nominee',
//     value: 'Add a nominee to your account',
//   },
//   {
//     id: 5,
//     name: 'Verify address using DigiLocker',
//     value: 'Verify and add your address',
//   },
//   {
//     id: 6,
//     name: 'E-sign document',
//     value: 'Verify and add your address',
//   },
// ];
const KycSteps: React.FC = (props: KycStepsProps) => {
  // navigation declarations
  const navigation = useNavigation<NavigationType>();

  const [apiLoading, setApiLoading] = useState<boolean>(false);
  const [isKycComplaint, setIsKycComplaint] = useState<boolean>(true);
  const [currentStep, setCurrentStep] = useState<number>(props?.route?.params.current_step);

  useEffect(() => {
    setIsKycComplaint(true);
  }, []);

  useEffect(() => {
    setCurrentStep(props.route.params.current_step);
    console.log('current step:::', props.route.params.current_step);
  }, [props?.route?.params.current_step]);

  // handing go back
  const _goBack = () => {
    navigation.goBack();
  };

  // // Function to handle the primary button
  // async function _handlePrimaryButton() {
  //   setApiLoading(true);

  //   if (currentStep == 2) {
  //     setTimeout(() => {
  //       setApiLoading(false);
  //       navigation.navigate('personal', {
  //         is_kycComplaint: isKycComplaint,
  //       });
  //     }, 300);
  //   } else if (currentStep == 3) {
  //     setTimeout(() => {
  //       setApiLoading(false);
  //       navigation.navigate('link-bank', {
  //         is_kycComplaint: isKycComplaint,
  //       });
  //     }, 300);
  //   } else if (currentStep == 4) {
  //     setTimeout(() => {
  //       setApiLoading(false);
  //       navigation.navigate('add-nominee', {
  //         nominee_id_number: null,
  //         is_kycComplaint: isKycComplaint,
  //         manage_nominee: false,
  //       });
  //     }, 300);
  //   } else if (currentStep == 5) {
  //     setTimeout(() => {
  //       setApiLoading(false);
  //       if (isKycComplaint == true) {
  //         navigation.navigate('digi-locker', {
  //           is_kycComplaint: isKycComplaint,
  //         });
  //       } else {
  //         navigation.navigate('add-address', {
  //           is_kycComplaint: isKycComplaint,
  //         });
  //       }
  //     }, 300);
  //   } else if (currentStep == 6) {
  //     setApiLoading(false);
  //     if (isKycComplaint == true) {
  //       navigation.navigate('e-sign', {
  //         is_kycComplaint: isKycComplaint,
  //       });
  //     }
  //   }
  // }

  // Function to handle the primary button
  async function _handlePrimaryButton() {
    setApiLoading(true);

    if (currentStep == 2) {
      setTimeout(() => {
        setApiLoading(false);
        if (isKycComplaint == true) {
          navigation.navigate('digi-locker', {
            is_kycComplaint: isKycComplaint,
          });
        } else {
          navigation.navigate('add-address', {
            is_kycComplaint: isKycComplaint,
          });
        }
      }, 300);
    } else if (currentStep == 3) {
      setTimeout(() => {
        setApiLoading(false);
        navigation.navigate('link-bank', {
          is_kycComplaint: isKycComplaint,
        });
      }, 300);
    } else if (currentStep == 4) {
      setApiLoading(false);
      if (isKycComplaint == true) {
        navigation.navigate('e-sign', {
          is_kycComplaint: isKycComplaint,
        });
      }
    }
  }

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
            <View style={[Styles.paddingHorizontal16]}>
              <View
                style={[
                  Styles.rowCenter,
                  Styles.spaceBetween,
                  Styles.marginTop16,
                  Styles.marginBottom16,
                ]}
              >
                <TouchableOpacity
                  activeOpacity={0.8}
                  onPress={_goBack}
                  hitSlop={{ top: 10, left: 10, right: 10, bottom: 10 }}
                >
                  <Icon name={'arrow-left'} size={CONSTANTS.Width16} color={COLORS.BLACK} />
                </TouchableOpacity>
                <View
                  style={[
                    Styles.borderWidth1,
                    Styles.borderColorAmericanSilver,
                    Styles.padding6,
                    Styles.borderRadius40,
                  ]}
                >
                  <Icon
                    name={'question-info'}
                    size={CONSTANTS.Width19}
                    color={COLORS.BLACK}
                    style={[Styles.alignItemsCenter]}
                  />
                </View>
              </View>

              <Text
                style={[
                  Styles.fontSize16,
                  Styles.lineHeight24,
                  Styles.rubikRegular,
                  Styles.colorCynder,
                ]}
              >
                Get going in {isKycComplaint ? 5 : 6} steps
              </Text>

              <View style={[Styles.paddingTop16]}>
                {STEPS.map((item, index) => {
                  return (
                    <View
                      key={index}
                      style={[
                        Styles.marginBottom24,
                        Styles.paddingLeft16,
                        Styles.spaceBetween,
                        Styles.rowCenter,
                        item.id == currentStep && [
                          Styles.paddingVertical16,
                          Styles.borderWidth1,
                          Styles.borderRadius12,
                          Styles.borderColorWhite,
                          Styles.backgroundColorGreyOpacity10,
                        ],
                      ]}
                    >
                      <View>
                        <Text
                          style={[
                            Styles.fontSize14,
                            Styles.lineHeight16,
                            currentStep >= item.id
                              ? [Styles.rubikSemibold, Styles.colorCynder]
                              : [Styles.rubikRegular, Styles.colorIronSideGrey],
                          ]}
                        >
                          {item.name}
                        </Text>

                        <View style={[Styles.rowCenter]}>
                          {item.id <= currentStep && (
                            <Text
                              style={[
                                Styles.fontSize12,
                                Styles.lineHeight16,
                                Styles.rubikRegular,
                                Styles.colorIronSideGrey,
                              ]}
                            >
                              {item.value}
                            </Text>
                          )}

                          {item.id == 1 && (
                            <View style={[Styles.rowCenter]}>
                              <View
                                style={[
                                  Styles.heightWidth6,
                                  Styles.borderRadius40,
                                  Styles.marginHorizontal4,
                                  Styles.backgroundColorGainsboro,
                                ]}
                              />
                              <Text
                                style={[
                                  Styles.fontSize12,
                                  Styles.lineHeight16,
                                  Styles.rubikRegular,
                                  Styles.colorIronSideGrey,
                                ]}
                              >
                                ABSPQ1234R
                              </Text>
                            </View>
                          )}
                        </View>
                      </View>
                      <View style={[Styles.paddingHorizontal16]}>
                        {item.id < currentStep ? (
                          <Icon
                            name={'tick-circle-green'}
                            size={CONSTANTS.Width24}
                            color={COLORS.SEA_GREEN}
                          />
                        ) : item.id == currentStep ? (
                          <View
                            style={[
                              Styles.heightWidth24,
                              Styles.backgroundColorPrimary,
                              Styles.borderRadius24,
                            ]}
                          >
                            <Text
                              style={[
                                Styles.fontSize12,
                                Styles.lineHeight16,
                                Styles.rubikSemibold,
                                Styles.colorPureWhite,
                                Styles.textAlignCenter,
                                Styles.paddingTop4,
                              ]}
                            >
                              {item.id}
                            </Text>
                          </View>
                        ) : (
                          <View
                            style={[
                              Styles.heightWidth24,
                              Styles.backgroundIronsideGrey,
                              Styles.borderRadius24,
                            ]}
                          >
                            <Text
                              style={[
                                Styles.fontSize12,
                                Styles.lineHeight16,
                                Styles.rubikSemibold,
                                Styles.colorPureWhite,
                                Styles.textAlignCenter,
                                Styles.paddingTop4,
                              ]}
                            >
                              {item.id}
                            </Text>
                          </View>
                        )}
                      </View>
                    </View>
                  );
                })}
              </View>
            </View>
          </ScrollView>

          <View style={[Styles.marginTop16, Styles.paddingHorizontal16, Styles.paddingBottom24]}>
            <PrimaryButton
              loading={apiLoading}
              type={2}
              disabled={false}
              onPress={() => _handlePrimaryButton()}
              label={'Next'}
            />
          </View>
        </ImageBackground>
      </View>
    </SafeAreaView>
  );
};
export default KycSteps;
