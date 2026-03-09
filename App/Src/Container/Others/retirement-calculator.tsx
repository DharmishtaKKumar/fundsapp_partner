/* File : retirement-calculators.tsx
 * Description : retirement calculators
 * Author URI : https://evoqins.com
 * Integrations : @react-navigation/stack,@react-navigation/native,react-native-linear-gradient,react-native-encrypted-storage
 * Version : v1.1
 */

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { View, StatusBar, ImageBackground, Text, TouchableOpacity, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// manual import
import { Styles, COLORS, CONSTANTS } from '../../../Theme';
import { myEdges } from '../../../Helper/type-models';
import Images from '../../../Assets/Images';
import { StackNavigationProp } from '@react-navigation/stack';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { _formatToRupees } from '../../../Helper/converter';
import Icon from '../../../Assets/icon';
import { ScrollView } from 'react-native';
import { SliderComponent } from '../../Components/Other';
import { SliderTextInput } from '../../Components/TextInputs';
import { PrimaryButton } from '../../Components/Buttons';

// define types
type RootStackParamList = Record<string, undefined>;

// define navigation type
type Screen0NavProp = StackNavigationProp<RootStackParamList>;

const RetirementCalculators: React.FC = () => {
  const currentAgeRef = useRef<TextInput>(null);
  const retireIntendRef = useRef<TextInput>(null);
  const expectancyRef = useRef<TextInput>(null);
  const monthlyExpenseRef = useRef<TextInput>(null);
  const retirementCorpusRef = useRef<TextInput>(null);
  const inflationRateRef = useRef<TextInput>(null);
  const preRetirementReturnRef = useRef<TextInput>(null);

  const postRetirementReturnRef = useRef<TextInput>(null);

  // navigation declarations
  const navigation = useNavigation<Screen0NavProp>();

  const [apiLoading, setApiLoading] = useState<boolean>(false);
  const [focusId, setFocusId] = useState<string>('');
  const [currentAge, setCurrentAge] = useState<number>(26);
  const [retireIntend, setRetireIntend] = useState<number>(64);
  const [expectancy, setExpectancy] = useState<number>(80);
  const [monthlyExpense, setMonthlyExpense] = useState<number>(40000);
  const [retirementCorpus, setRetirementCorpus] = useState<number>(3400);
  const [inflationRate, setInflationRate] = useState<number>(10);
  const [preRetirementReturns, setPreRetirementReturns] = useState<number>(9);
  const [postRetirementReturns, setPostRetirementReturns] = useState<number>(10);
  const [isInvest, setIsInvest] = useState<boolean>(false);
  const [recommendedCorpus, setRecommendedCorpus] = useState<number>(0);
  const [recommendedSIP, setRecommendedSIP] = useState<number>(0);

  useFocusEffect(
    useCallback(() => {
      // This runs every time the screen is focused
      setIsInvest(isInvest);
    }, []),
  );

  useEffect(() => {
    if (isInvest == true && (inflationRate || preRetirementReturns || postRetirementReturns)) {
      setIsInvest(false);
    }
  }, [inflationRate, preRetirementReturns, postRetirementReturns]);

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
      setInflationRate(to_string_value);
    } else if (type == 2) {
      setPreRetirementReturns(to_string_value);
    } else if (type == 3) {
      setPostRetirementReturns(to_string_value);
    }
  };

  function _handleChangeValue(type: number, value: number) {
    const to_string_value = value.toString();
    if (type == 1) {
      setInflationRate(to_string_value);
    } else if (type == 2) {
      setPreRetirementReturns(to_string_value);
    } else if (type == 3) {
      setPostRetirementReturns(to_string_value);
    }
  }

  // Function to handle the primary button
  async function _handlePrimaryButton() {
    console.log('currentAge:', currentAge);
    console.log('retireIntend:', retireIntend);
    console.log('expectancy:', expectancy);
    console.log('monthlyExpense:', monthlyExpense);
    console.log('retirementCorpus:', retirementCorpus);
    console.log('inflationRate:', inflationRate);
    console.log('preRetirementReturns:', preRetirementReturns);
    console.log('postRetirementReturns:', postRetirementReturns);

    setApiLoading(true);
    setTimeout(() => {
      setApiLoading(false);
      // Convert strings to numbers
      const current_age = parseInt(currentAge);
      const retireAge = parseInt(retireIntend);
      const lifeExp = parseInt(expectancy);
      const monthlyExp = parseFloat(monthlyExpense.toString().replace(/,/g, ''));
      const existingCorpus = parseFloat(retirementCorpus.toString().replace(/,/g, ''));
      const inflation = parseFloat(inflationRate) / 100;
      const preRetReturn = parseFloat(preRetirementReturns) / 100;
      const postRetReturn = parseFloat(postRetirementReturns) / 100;

      const yearsToRetire = retireAge - current_age;
      const yearsOfRetirement = lifeExp - retireAge;

      // Step 1: Future monthly expenses
      const futureMonthlyExpense = monthlyExp * Math.pow(1 + inflation, yearsToRetire);

      // Step 2: Corpus required at retirement
      // const corpusRequired =
      //   (futureMonthlyExpense * 12 * (1 - Math.pow(1 + postRetReturn, -yearsOfRetirement))) /
      //   postRetReturn;
      const realReturn = (1 + postRetReturn) / (1 + inflation) - 1;
      let corpusRequired;

      // avoid division by zero
      if (realReturn === 0) {
        corpusRequired = futureMonthlyExpense * 12 * yearsOfRetirement;
        console.warn('⚠️ Real return is zero — check inflation and return inputs');
      } else {
        corpusRequired =
          (futureMonthlyExpense * 12 * (1 - Math.pow(1 + realReturn, -yearsOfRetirement))) /
          realReturn;
      }

      // Step 3: Recommended SIP
      const monthlyPreRetReturn = preRetReturn / 12;
      const totalMonths = yearsToRetire * 12;

      let sipRequired;
      if (monthlyPreRetReturn === 0) {
        sipRequired = (corpusRequired - existingCorpus) / totalMonths;
      } else {
        sipRequired =
          (monthlyPreRetReturn *
            (corpusRequired - existingCorpus * Math.pow(1 + monthlyPreRetReturn, totalMonths))) /
          (Math.pow(1 + monthlyPreRetReturn, totalMonths) - 1);
      }

      // Update states
      setRecommendedCorpus(corpusRequired);
      setRecommendedSIP(sipRequired);
      setIsInvest(true);
    }, 300);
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
                  Retirement Calculator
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
                  Current age
                </Text>
                <View>
                  <SliderTextInput
                    id="current_age"
                    prefix={null}
                    suffix={currentAge > 1 ? 'Yrs' : 'Yr'}
                    value={currentAge.toString()}
                    isMandatory={true}
                    inputRef={currentAgeRef}
                    editable={isInvest == false}
                    focusId={focusId}
                    secureTextEntry={false}
                    maxLength={3}
                    keyboardType="number-pad"
                    autoCapitalize="none"
                    autoFocus={false}
                    onBlur={() => _onBlurAnimation()}
                    onFocus={() => _onFocusAnimation('currentAge')}
                    onChangeText={(val) => setCurrentAge(val)}
                    onSubmitEditing={() => currentAgeRef.current?.focus()}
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
                  When do you intend to retire
                </Text>

                <View>
                  <SliderTextInput
                    id="retire_intend"
                    prefix={null}
                    suffix={retireIntend > 1 ? 'Yrs' : 'Yr'}
                    value={retireIntend.toString()}
                    isMandatory={true}
                    inputRef={retireIntendRef}
                    editable={isInvest == false}
                    focusId={focusId}
                    secureTextEntry={false}
                    maxLength={3}
                    keyboardType="number-pad"
                    autoCapitalize="none"
                    autoFocus={false}
                    onBlur={() => _onBlurAnimation()}
                    onFocus={() => _onFocusAnimation('retireIntend')}
                    onChangeText={(val) => setRetireIntend(val)}
                    onSubmitEditing={() => retireIntendRef.current?.focus()}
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
                  Expected life expectancy
                </Text>

                <View>
                  <SliderTextInput
                    id="expectancy"
                    prefix={null}
                    suffix={expectancy > 1 ? 'Yrs' : 'Yr'}
                    value={expectancy.toString()}
                    isMandatory={true}
                    inputRef={expectancyRef}
                    editable={isInvest == false}
                    focusId={focusId}
                    secureTextEntry={false}
                    maxLength={3}
                    keyboardType="number-pad"
                    autoCapitalize="none"
                    autoFocus={false}
                    onBlur={() => _onBlurAnimation()}
                    onFocus={() => _onFocusAnimation('expectancy')}
                    onChangeText={(val) => setExpectancy(val)}
                    onSubmitEditing={() => expectancyRef.current?.focus()}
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
                  Your current monthly expenses?
                </Text>

                <View>
                  <SliderTextInput
                    id="monthly_expense"
                    prefix={'₹'}
                    suffix={null}
                    value={_formatToRupees(monthlyExpense)}
                    isMandatory={true}
                    inputRef={monthlyExpenseRef}
                    editable={isInvest == false}
                    focusId={focusId}
                    secureTextEntry={false}
                    maxLength={7}
                    keyboardType={'number-pad'}
                    autoCapitalize="none"
                    autoFocus={false}
                    onBlur={() => _onBlurAnimation()}
                    onFocus={() => _onFocusAnimation('monthlyExpense')}
                    onChangeText={(val) => setMonthlyExpense(val)}
                    onSubmitEditing={() => monthlyExpenseRef.current?.focus()}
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
                  Any existing retirement corpus
                </Text>

                <View>
                  <SliderTextInput
                    id="retirement_corpus"
                    prefix={'₹'}
                    suffix={null}
                    value={_formatToRupees(retirementCorpus)}
                    isMandatory={true}
                    inputRef={retirementCorpusRef}
                    editable={isInvest == false}
                    focusId={focusId}
                    secureTextEntry={false}
                    maxLength={7}
                    keyboardType="number-pad"
                    autoCapitalize="none"
                    autoFocus={false}
                    onBlur={() => _onBlurAnimation()}
                    onFocus={() => _onFocusAnimation('retirementCorpus')}
                    onChangeText={(val) => setRetirementCorpus(val)}
                    onSubmitEditing={() => retirementCorpusRef.current?.focus()}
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
                    Expected inflation rate (p.a)
                  </Text>

                  <View>
                    <SliderTextInput
                      id="inflation_rate"
                      prefix={null}
                      suffix={'%'}
                      value={inflationRate.toString()}
                      isMandatory={true}
                      inputRef={inflationRateRef}
                      editable={isInvest == false}
                      focusId={focusId}
                      secureTextEntry={false}
                      maxLength={7}
                      keyboardType="number-pad"
                      autoCapitalize="none"
                      autoFocus={false}
                      onBlur={() => _onBlurAnimation()}
                      onFocus={() => _onFocusAnimation('inflationRate')}
                      onChangeText={(val) => setInflationRate(val)}
                      onSubmitEditing={() => inflationRateRef.current?.focus()}
                    />
                  </View>
                </View>
                <SliderComponent
                  type={3}
                  value={inflationRate}
                  onValueChange={(val) => _handleSlider(1, val)}
                  onValueVaries={(val) => _handleChangeValue(1, val)}
                  slider_height={8}
                  step={10}
                  slider_width={328}
                  min={1}
                  max={100}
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
                    Expected pre retirement returns
                  </Text>

                  <View>
                    <SliderTextInput
                      id="pre_retirement_returns"
                      prefix={null}
                      suffix={'%'}
                      value={preRetirementReturns.toString()}
                      isMandatory={true}
                      inputRef={preRetirementReturnRef}
                      editable={isInvest == false}
                      focusId={focusId}
                      secureTextEntry={false}
                      maxLength={3}
                      keyboardType="number-pad"
                      autoCapitalize="none"
                      autoFocus={false}
                      onBlur={() => _onBlurAnimation()}
                      onFocus={() => _onFocusAnimation('preRetirementReturns')}
                      onChangeText={(val) => setPreRetirementReturns(val)}
                      onSubmitEditing={() => preRetirementReturnRef.current?.focus()}
                    />
                  </View>
                </View>
                <SliderComponent
                  type={3}
                  value={preRetirementReturns}
                  onValueChange={(val) => _handleSlider(2, val)}
                  onValueVaries={(val) => _handleChangeValue(2, val)}
                  slider_height={8}
                  step={1}
                  slider_width={328}
                  min={1}
                  max={12}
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
                    Expected post retirement returns
                  </Text>

                  <View>
                    <SliderTextInput
                      id="post_retirement_returns"
                      prefix={null}
                      suffix={'%'}
                      value={postRetirementReturns.toString()}
                      isMandatory={true}
                      inputRef={preRetirementReturnRef}
                      editable={isInvest == false}
                      focusId={focusId}
                      secureTextEntry={false}
                      maxLength={3}
                      keyboardType="number-pad"
                      autoCapitalize="none"
                      autoFocus={false}
                      onBlur={() => _onBlurAnimation()}
                      onFocus={() => _onFocusAnimation('postRetirementReturns')}
                      onChangeText={(val) => setPostRetirementReturns(val)}
                      onSubmitEditing={() => postRetirementReturnRef.current?.focus()}
                    />
                  </View>
                </View>
                <SliderComponent
                  type={3}
                  value={postRetirementReturns}
                  onValueChange={(val) => _handleSlider(3, val)}
                  onValueVaries={(val) => _handleChangeValue(3, val)}
                  slider_height={8}
                  step={1}
                  slider_width={328}
                  min={1}
                  max={12}
                />
              </>

              {isInvest == true && (
                <View
                  style={[
                    Styles.marginTop16,
                    Styles.borderWidth1,
                    Styles.borderRadius24,
                    Styles.borderColorWhite,
                    Styles.padding16,
                    Styles.backgroundColorWhiteOpacity50,
                  ]}
                >
                  <Text
                    style={[
                      Styles.fontSize14,
                      Styles.lineHeight20,
                      Styles.rubikMedium,
                      Styles.colorCynder,
                    ]}
                  >
                    You are aiming for{' '}
                    <Text
                      style={[
                        Styles.fontSize14,
                        Styles.lineHeight20,
                        Styles.rubikMedium,
                        Styles.colorSeaGreen,
                      ]}
                    >
                      ₹{_formatToRupees(recommendedCorpus.toFixed(0))}{' '}
                    </Text>
                    by retirement.
                  </Text>

                  <Text
                    style={[
                      Styles.fontSize12,
                      Styles.lineHeight16,
                      Styles.rubikRegular,
                      Styles.colorIronSideGrey,
                    ]}
                  >
                    You will need this amount at retirement to maintain your current lifestyle and
                    stay financially secure.
                  </Text>

                  <View
                    style={[
                      Styles.borderWidth1,
                      Styles.borderColorWhite,
                      Styles.borderRadius24,
                      Styles.padding16,
                      Styles.backgroundColorWhiteOpacity70,
                      Styles.marginTop16,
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
                        Recommended corpus
                      </Text>

                      <Text
                        style={[
                          Styles.fontSize14,
                          Styles.lineHeight20,
                          Styles.rubikMedium,
                          Styles.colorSeaGreen,
                        ]}
                      >
                        ₹{_formatToRupees(recommendedCorpus.toFixed(0))}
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
                        Recommended SIP
                      </Text>

                      <Text
                        style={[
                          Styles.fontSize14,
                          Styles.lineHeight20,
                          Styles.rubikMedium,
                          Styles.colorSeaGreen,
                        ]}
                      >
                        ₹{_formatToRupees(recommendedSIP.toFixed(0))}
                      </Text>
                    </View>
                  </View>
                </View>
              )}
            </View>
          </ScrollView>
          <View style={[Styles.paddingHorizontal16, Styles.paddingBottom24]}>
            <PrimaryButton
              loading={apiLoading}
              type={2}
              disabled={false}
              onPress={() => _handlePrimaryButton()}
              label={isInvest == false ? 'Calculate' : 'Invest'}
            />
          </View>
        </ImageBackground>
      </View>
    </SafeAreaView>
  );
};

export default RetirementCalculators;
