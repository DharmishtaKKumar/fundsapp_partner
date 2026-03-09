/* File : set-sip.tsx
 * Description : set sip
 * Author URI : https://evoqins.com
 * Integrations : @react-navigation/stack,@react-navigation/native,react-native-linear-gradient,react-native-encrypted-storage
 * Version : v1.1
 */

import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  StatusBar,
  ScrollView,
  ImageBackground,
  Text,
  Image,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// manual import
import { Styles, COLORS } from '../../../Theme';
import { myEdges } from '../../../Helper/type-models';
import Images from '../../../Assets/Images';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import HeaderTab from '../../Components/Tabs/header-tab';
import { CustomTextInput } from '../../Components/TextInputs';
import { BlurView } from '@sbaiahmed1/react-native-blur';
import { PrimaryButton } from '../../Components/Buttons';

// define types
type RootStackParamList = Record<string, undefined>;

// define navigation type
type NavigationType = StackNavigationProp<RootStackParamList>;

// Define the type for component props
type SetSipProps = {
  title: string;
  value: string;
  icon: boolean;
};

const SetSip: React.FC = (props: SetSipProps) => {
  // navigation variable
  const navigation = useNavigation<NavigationType>();

  // useRef variables
  const sipAmountRef = useRef<TextInput>(null);
  const lumpsumAmountRef = useRef<TextInput>(null);
  const [goalData, setGoalData] = useState<any>(props.route.params?.goal_data);
  const [apiLoading, setApiLoading] = useState<boolean>(false);
  const [sipAmount, setSipAmount] = useState<string>('');
  const [sipAmountError, setSipAmountError] = useState<string>('');
  const [lumpsumAmount, setLumpsumAmount] = useState<string>('');
  const [lumpsumAmountError, setlumpsumAmountError] = useState<string>('');
  const [focusId, setFocusId] = useState<string>('');
  const [isEnabled, setIsEnabled] = useState<boolean>(false);

  useEffect(() => {
    setGoalData(props.route.params?.goal_data);
  }, [props.route.params?.goal_data]);

  useEffect(() => {
    setSipAmountError('');
  }, [sipAmount]);

  useEffect(() => {
    setlumpsumAmountError('');
  }, [lumpsumAmount]);

  // Function - handle blur
  const _onBlurAnimation = () => {
    setFocusId('');
  };

  // Function - focus
  const _onFocusAnimation = (val: string) => {
    setFocusId(val);
  };

  const _validation = () => {
    if (sipAmount.length == 0) {
      setSipAmountError('Please enter the amount');
      return false;
    } else if (isEnabled == true) {
      if (lumpsumAmount.length == 0) {
        setlumpsumAmountError('Please enter the value');
        return false;
      }
    }
    return true;
  };

  // Function to handle the API
  async function _handlePrimaryButton() {
    setApiLoading(true);
    const is_valid = _validation();
    if (is_valid == true) {
      setTimeout(() => {
        setApiLoading(false);
        // navigation.goBack(sipAmount, lumpsumAmount);
        //     navigation.navigate('goal-summary', {
        //   returnedString: sipAmount,
        //   investmentAmount: lumpsumAmount,
        // });

        props.route.params?.onGoBack(sipAmount, lumpsumAmount);
        navigation.goBack();
      }, 300);
    } else {
      setApiLoading(false);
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
            <View style={[Styles.padding16]}>
              <HeaderTab navigationEnabled={true} type={1} screen_name={'Set SIP'} icon={false} />

              <View
                style={[
                  Styles.marginTop22,
                  Styles.backgroundColorWhiteOpacity50,
                  Styles.borderWidth1,
                  Styles.borderColorWhite,
                  Styles.borderRadius20,
                  Styles.padding16,
                ]}
              >
                <View style={[Styles.rowCenter, Styles.marginRight12]}>
                  <Image
                    source={goalData.image}
                    resizeMode={'contain'}
                    style={[Styles.width32, Styles.height32, Styles.marginRight6]}
                  />
                  <View>
                    <Text
                      style={[
                        Styles.fontSize12,
                        Styles.lineHeight12,
                        Styles.colorCynder,
                        Styles.rubikMedium,
                      ]}
                    >
                      Invest in {goalData.name}
                    </Text>

                    <Text
                      style={[
                        Styles.fontSize10,
                        Styles.lineHeight12,
                        Styles.colorIronSideGrey,
                        Styles.rubikRegular,
                        Styles.paddingTop8,
                      ]}
                    >
                      Start your journey to the dream house today.
                    </Text>
                  </View>
                </View>
              </View>

              <View style={[Styles.marginTop24]}>
                <Text
                  style={[
                    Styles.fontSize14,
                    Styles.lineHeight20,
                    Styles.rubikRegular,
                    Styles.colorCynder,
                  ]}
                >
                  Add New SIP Amount
                </Text>
              </View>
              <View style={[Styles.paddingTop16]}>
                <CustomTextInput
                  id="sip_amount"
                  prefix={'₹'}
                  suffix={null}
                  label="Set new SIP amount"
                  value={sipAmount ?? ''}
                  amountFormatted={true}
                  inputRef={sipAmountRef}
                  error={sipAmountError}
                  placeHolder="0"
                  editable={true}
                  focusId={focusId}
                  secureTextEntry={false}
                  returnKeyType="done"
                  maxLength={7}
                  keyboardType="number-pad"
                  autoCapitalize="none"
                  autoFocus={false}
                  onChangeText={(val) => setSipAmount(val)}
                  onBlur={() => _onBlurAnimation()}
                  onFocus={() => _onFocusAnimation('sipAmount')}
                  autoCompleteType="none"
                  onSubmitEditing={() => lumpsumAmountRef.current?.focus()}
                />
              </View>

              <View style={[Styles.rowCenter, Styles.paddingTop25]}>
                <View
                  style={[
                    Styles.height1,
                    Styles.backgroundColorLavendarBlue,
                    Styles.width138,
                    Styles.marginRight12,
                  ]}
                />
                <Text
                  style={[
                    Styles.fontSize12,
                    Styles.lineHeight16,
                    Styles.rubikMedium,
                    Styles.justifyCenter,
                    Styles.colorPrimary,
                  ]}
                >
                  OR
                </Text>
                <View
                  style={[
                    Styles.height1,
                    Styles.backgroundColorLavendarBlue,
                    Styles.width138,
                    Styles.marginLeft12,
                  ]}
                />
              </View>

              <View style={[Styles.paddingTop16, Styles.rowCenter, Styles.spaceBetween]}>
                <Text
                  style={[
                    Styles.fontSize12,
                    Styles.lineHeight20,
                    Styles.rubikMedium,
                    Styles.colorCynder,
                  ]}
                >
                  Invest a lumpsum amount
                </Text>

                <View
                  style={[
                    Styles.borderWidth1,
                    Styles.borderColorWhite,
                    Styles.borderRadius32,
                    Styles.width36,
                    Styles.height20,
                    isEnabled ? Styles.backgroundColorsDarkPrimary : Styles.backgroundGreyGoose,
                  ]}
                >
                  <TouchableOpacity
                    activeOpacity={0.8}
                    onPress={() => setIsEnabled(!isEnabled)}
                    style={[Styles.width36, Styles.height20]}
                  >
                    {isEnabled == false && (
                      <BlurView
                        style={[Styles.positionAbsolute]}
                        blurType="light" // "light" | "dark" | "xlight"
                        blurAmount={3} // 👈 make this higher (10–25) for visible blur
                        reducedTransparencyFallbackColor="white"
                      />
                    )}

                    <View
                      style={[
                        Styles.width16,
                        Styles.height17,
                        Styles.borderRadius32,
                        Styles.backgroundColorPrimary,
                        Styles.marginTop1,
                        Styles.marginLeft1,
                        Styles.marginRight2,
                        isEnabled
                          ? Styles.backgroundColorPureWhite
                          : Styles.backgroundColorPureWhite,
                        { alignSelf: isEnabled ? 'flex-end' : 'flex-start' },
                      ]}
                    />
                  </TouchableOpacity>
                </View>
              </View>
              {isEnabled == true && (
                <View style={[Styles.paddingTop16]}>
                  <CustomTextInput
                    id="lumpsum_amount"
                    prefix={'₹'}
                    suffix={null}
                    label="Add lumpsum amount"
                    value={lumpsumAmount ?? ''}
                    amountFormatted={true}
                    inputRef={lumpsumAmountRef}
                    error={lumpsumAmountError}
                    placeHolder="0"
                    editable={true}
                    focusId={focusId}
                    secureTextEntry={false}
                    returnKeyType="done"
                    maxLength={7}
                    keyboardType="number-pad"
                    autoCapitalize="none"
                    autoFocus={false}
                    onChangeText={(val) => setLumpsumAmount(val)}
                    onBlur={() => _onBlurAnimation()}
                    onFocus={() => _onFocusAnimation('sipAmount')}
                    autoCompleteType="none"
                    onSubmitEditing={() => lumpsumAmountRef.current?.focus()}
                  />
                </View>
              )}
            </View>
          </ScrollView>
          <View style={[Styles.marginTop16, Styles.paddingHorizontal16, Styles.paddingBottom24]}>
            <PrimaryButton
              loading={apiLoading}
              type={2}
              disabled={false}
              onPress={() => _handlePrimaryButton()}
              label={'Save Changes'}
            />
          </View>
        </ImageBackground>
      </View>
    </SafeAreaView>
  );
};

export default SetSip;
