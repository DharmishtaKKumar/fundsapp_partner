/* File : swp-calculators.tsx
 * Description : swp calculators
 * Author URI : https://evoqins.com
 * Integrations : @react-navigation/stack,@react-navigation/native,react-native-linear-gradient,react-native-encrypted-storage
 * Version : v1.1
 */

import React, { useRef, useState } from 'react';
import { View, StatusBar, ImageBackground, Text, TouchableOpacity, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// manual import
import { Styles, COLORS, CONSTANTS } from '../../../Theme';
import { myEdges } from '../../../Helper/type-models';
import Images from '../../../Assets/Images';
import { StackNavigationProp } from '@react-navigation/stack';
import { useNavigation } from '@react-navigation/native';
import { _formatToRupees } from '../../../Helper/converter';
import Icon from '../../../Assets/icon';
import { ScrollView } from 'react-native';
import { SliderComponent } from '../../Components/Other';
import { SliderTextInput } from '../../Components/TextInputs';
// define types
type RootStackParamList = Record<string, undefined>;

// define navigation type
type Screen0NavProp = StackNavigationProp<RootStackParamList>;

const SwpCalculators: React.FC = () => {
  const startSwpRef = useRef<TextInput>(null);
  const tenureRef = useRef<TextInput>(null);
  const investAmountRef = useRef<TextInput>(null);
  const returnsRateRef = useRef<TextInput>(null);

  const postRetirementReturnRef = useRef<TextInput>(null);

  // navigation declarations
  const navigation = useNavigation<Screen0NavProp>();

  const [focusId, setFocusId] = useState<string>('');

  const [startSwp, setStartSwp] = useState<number>(6);
  const [tenure, setTenure] = useState<number>(8);

  const [investAmount, setInvestAmount] = useState<number>(150000);

  const [withdrawalAmount, setWithdrawalAmount] = useState<number>(20000);
  const [returnsRate, setReturnsRate] = useState<number>(10);

  // handing go back
  const _goBack = () => {
    navigation.goBack();
  };

  // Function - handle blur
  const _onBlurAnimation = () => {
    setFocusId('');
  };

  // Function - focus
  const _onFocusAnimation = (val: string) => {
    setFocusId(val);
  };

  //Function to handle the change in slider
  const _handleSlider = (type: number, value: number) => {
    const to_string_value = value.toString();

    if (type == 1) {
      setInvestAmount(to_string_value);
    } else if (type == 2) {
      setWithdrawalAmount(to_string_value);
    } else if (type == 3) {
      setReturnsRate(to_string_value);
    }
  };

  function _handleChangeValue(type: number, value: number) {
    const to_string_value = value.toString();
    if (type == 1) {
      setInvestAmount(to_string_value);
    } else if (type == 2) {
      setWithdrawalAmount(to_string_value);
    } else if (type == 3) {
      setReturnsRate(to_string_value);
    }
  }

  const annualRate = parseFloat(returnsRate) || 0;
  const monthlyRate = annualRate / 12 / 100;
  const months = parseInt(tenure) * 12 || 0;
  const withdrawal = parseFloat(withdrawalAmount) || 0;
  const invest = parseFloat(investAmount) || 0;

  let futureValue = invest;
  for (let i = 0; i < months; i++) {
    futureValue = futureValue * (1 + monthlyRate) - withdrawal;
    if (futureValue <= 0) {
      futureValue = 0;
      break;
    }
  }

  const totalWithdrawalAmount = withdrawal * months;

  const numberOfWithdrawals = months;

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
            <View style={[Styles.flexOne, Styles.paddingTop20, Styles.paddingHorizontal16]}>
              <View style={[Styles.justifyFlexStart, Styles.rowCenter, Styles.marginBottom24]}>
                <TouchableOpacity
                  activeOpacity={0.8}
                  onPress={_goBack}
                  hitSlop={{ top: 10, left: 10, right: 10, bottom: 10 }}
                  style={[Styles.marginRight8]}
                >
                  <Icon name={'arrow-left'} size={CONSTANTS.Width16} color={COLORS.BLACK} />
                </TouchableOpacity>

                <Text
                  style={[
                    Styles.fontSize14,
                    Styles.lineHeight20,
                    Styles.rubikRegular,
                    Styles.colorCynder,
                  ]}
                >
                  SWP Calculator
                </Text>
              </View>

              <View style={[Styles.rowCenter, Styles.spaceBetween, Styles.marginBottom16]}>
                <Text
                  style={[
                    Styles.fontSize14,
                    Styles.lineHeight18,
                    Styles.colorCynder,
                    Styles.rubikRegular,
                  ]}
                >
                  Start SWP after how many years?
                </Text>
                <View>
                  <SliderTextInput
                    id="start_swp"
                    prefix={null}
                    suffix={startSwp > 1 ? 'Yrs' : 'Yr'}
                    value={startSwp.toString()}
                    isMandatory={true}
                    inputRef={startSwpRef}
                    editable={true}
                    focusId={focusId}
                    secureTextEntry={false}
                    maxLength={3}
                    keyboardType="number-pad"
                    autoCapitalize="none"
                    autoFocus={false}
                    onBlur={() => _onBlurAnimation()}
                    onFocus={() => _onFocusAnimation('startSwp')}
                    onChangeText={(val) => setStartSwp(val)}
                    onSubmitEditing={() => startSwpRef.current?.focus()}
                  />
                </View>
              </View>

              <View style={[Styles.rowCenter, Styles.spaceBetween, Styles.marginBottom16]}>
                <Text
                  style={[
                    Styles.fontSize14,
                    Styles.lineHeight18,
                    Styles.colorCynder,
                    Styles.rubikRegular,
                  ]}
                >
                  Tenure
                </Text>

                <View>
                  <SliderTextInput
                    id="tenure"
                    prefix={null}
                    suffix={tenure > 1 ? 'Yrs' : 'Yr'}
                    value={tenure.toString()}
                    isMandatory={true}
                    inputRef={tenureRef}
                    editable={true}
                    focusId={focusId}
                    secureTextEntry={false}
                    maxLength={3}
                    keyboardType="number-pad"
                    autoCapitalize="none"
                    autoFocus={false}
                    onBlur={() => _onBlurAnimation()}
                    onFocus={() => _onFocusAnimation('tenure')}
                    onChangeText={(val) => setTenure(val)}
                    onSubmitEditing={() => tenureRef.current?.focus()}
                  />
                </View>
              </View>

              <>
                <View style={[Styles.rowCenter, Styles.spaceBetween]}>
                  <Text
                    style={[
                      Styles.fontSize14,
                      Styles.lineHeight18,
                      Styles.colorCynder,
                      Styles.rubikRegular,
                    ]}
                  >
                    Total investment amount
                  </Text>

                  <View>
                    <SliderTextInput
                      id="invest_amount"
                      prefix={'₹'}
                      suffix={null}
                      value={_formatToRupees(investAmount)}
                      isMandatory={true}
                      inputRef={investAmountRef}
                      editable={true}
                      focusId={focusId}
                      secureTextEntry={false}
                      maxLength={10}
                      keyboardType="number-pad"
                      autoCapitalize="none"
                      autoFocus={false}
                      onBlur={() => _onBlurAnimation()}
                      onFocus={() => _onFocusAnimation('investAmount')}
                      onChangeText={(val) => setInvestAmount(val)}
                      onSubmitEditing={() => investAmountRef.current?.focus()}
                    />
                  </View>
                </View>
                <SliderComponent
                  type={3}
                  value={investAmount}
                  onValueChange={(val) => _handleSlider(1, val)}
                  onValueVaries={(val) => _handleChangeValue(1, val)}
                  slider_height={8}
                  step={100}
                  slider_width={328}
                  min={1000}
                  max={1000000}
                />
              </>

              <>
                <View style={[Styles.rowCenter, Styles.spaceBetween]}>
                  <Text
                    style={[
                      Styles.fontSize14,
                      Styles.lineHeight18,
                      Styles.colorCynder,
                      Styles.rubikRegular,
                    ]}
                  >
                    Withdrawal per month
                  </Text>

                  <View>
                    <SliderTextInput
                      id="withdrawal_amount"
                      prefix={'₹'}
                      suffix={null}
                      value={_formatToRupees(withdrawalAmount)}
                      isMandatory={true}
                      inputRef={returnsRateRef}
                      editable={true}
                      focusId={focusId}
                      secureTextEntry={false}
                      maxLength={10}
                      keyboardType="number-pad"
                      autoCapitalize="none"
                      autoFocus={false}
                      onBlur={() => _onBlurAnimation()}
                      onFocus={() => _onFocusAnimation('withdrawalAmount')}
                      onChangeText={(val) => setWithdrawalAmount(val)}
                      onSubmitEditing={() => returnsRateRef.current?.focus()}
                    />
                  </View>
                </View>
                <SliderComponent
                  type={3}
                  value={withdrawalAmount}
                  onValueChange={(val) => _handleSlider(2, val)}
                  onValueVaries={(val) => _handleChangeValue(2, val)}
                  slider_height={8}
                  step={100}
                  slider_width={328}
                  min={1000}
                  max={2000000}
                />
              </>

              <>
                <View style={[Styles.rowCenter, Styles.spaceBetween]}>
                  <Text
                    style={[
                      Styles.fontSize14,
                      Styles.lineHeight18,
                      Styles.colorCynder,
                      Styles.rubikRegular,
                    ]}
                  >
                    Expected return rate (p.a)
                  </Text>

                  <View>
                    <SliderTextInput
                      id="returns_rate"
                      prefix={null}
                      suffix={'%'}
                      value={returnsRate.toString()}
                      isMandatory={true}
                      inputRef={returnsRateRef}
                      editable={true}
                      focusId={focusId}
                      secureTextEntry={false}
                      maxLength={3}
                      keyboardType="number-pad"
                      autoCapitalize="none"
                      autoFocus={false}
                      onBlur={() => _onBlurAnimation()}
                      onFocus={() => _onFocusAnimation('returnsRate')}
                      onChangeText={(val) => setReturnsRate(val)}
                      onSubmitEditing={() => postRetirementReturnRef.current?.focus()}
                    />
                  </View>
                </View>
                <SliderComponent
                  type={3}
                  value={returnsRate}
                  onValueChange={(val) => _handleSlider(3, val)}
                  onValueVaries={(val) => _handleChangeValue(3, val)}
                  slider_height={8}
                  step={1}
                  slider_width={328}
                  min={1}
                  max={20}
                />
              </>

              <View
                style={[
                  Styles.marginTop16,
                  Styles.borderWidth1,
                  Styles.borderRadius24,
                  Styles.borderColorWhite,
                  Styles.padding16,
                  Styles.backgroundColorWhiteOpacity30,
                ]}
              >
                <View style={[Styles.rowCenter, Styles.spaceBetween]}>
                  <Text
                    style={[
                      Styles.fontSize12,
                      Styles.lineHeight16,
                      Styles.rubikRegular,
                      Styles.colorIronSideGrey,
                    ]}
                  >
                    Future Value of Invested Amount
                  </Text>

                  <Text
                    style={[
                      Styles.fontSize14,
                      Styles.lineHeight20,
                      Styles.rubikMedium,
                      Styles.colorCynder,
                    ]}
                  >
                    ₹{_formatToRupees((invest * Math.pow(1 + monthlyRate, months)).toFixed(0))}
                  </Text>
                </View>
                <View style={[Styles.rowCenter, Styles.spaceBetween, Styles.paddingTop8]}>
                  <Text
                    style={[
                      Styles.fontSize12,
                      Styles.lineHeight16,
                      Styles.rubikRegular,
                      Styles.colorIronSideGrey,
                    ]}
                  >
                    Number of Withdrawals
                  </Text>

                  <Text
                    style={[
                      Styles.fontSize14,
                      Styles.lineHeight20,
                      Styles.rubikMedium,
                      Styles.colorCynder,
                    ]}
                  >
                    {numberOfWithdrawals}
                  </Text>
                </View>
                <View style={[Styles.rowCenter, Styles.spaceBetween, Styles.paddingTop8]}>
                  <Text
                    style={[
                      Styles.fontSize12,
                      Styles.lineHeight16,
                      Styles.rubikRegular,
                      Styles.colorIronSideGrey,
                    ]}
                  >
                    Total Withdrawal Amount
                  </Text>

                  <Text
                    style={[
                      Styles.fontSize14,
                      Styles.lineHeight20,
                      Styles.rubikMedium,
                      Styles.colorCynder,
                    ]}
                  >
                    ₹{_formatToRupees(totalWithdrawalAmount.toFixed(0))}
                  </Text>
                </View>

                <View style={[Styles.rowCenter, Styles.spaceBetween, Styles.paddingTop8]}>
                  <Text
                    style={[
                      Styles.fontSize12,
                      Styles.lineHeight16,
                      Styles.rubikRegular,
                      Styles.colorIronSideGrey,
                    ]}
                  >
                    Final Balance Amount
                  </Text>

                  <Text
                    style={[
                      Styles.fontSize14,
                      Styles.lineHeight20,
                      Styles.rubikMedium,
                      Styles.colorSeaGreen,
                    ]}
                  >
                    ₹{_formatToRupees(futureValue.toFixed(0))}
                  </Text>
                </View>
              </View>
            </View>
          </ScrollView>
        </ImageBackground>
      </View>
    </SafeAreaView>
  );
};

export default SwpCalculators;
