/* File : sip-calculators.tsx
 * Description : sip calculators
 * Author URI : https://evoqins.com
 * Integrations : @react-navigation/stack,@react-navigation/native,react-native-linear-gradient,react-native-encrypted-storage
 * Version : v1.1
 */

import React, { useRef, useState, useEffect } from 'react';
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
import { CircleChart } from '../../Components/Charts';
import { SliderTextInput } from '../../Components/TextInputs';

// define types
type RootStackParamList = Record<string, undefined>;

// define navigation type
type Screen0NavProp = StackNavigationProp<RootStackParamList>;

const FILTER_ITEMS = [
  {
    id: 1,
    name: 'SIP',
  },
  {
    id: 2,
    name: 'Lumpsum',
  },
];

const SipCalculators: React.FC = () => {
  const sliderValueRef = useRef<TextInput>(null);
  const returnRateRef = useRef<TextInput>(null);
  const tenureRef = useRef<TextInput>(null);

  // navigation declarations
  const navigation = useNavigation<Screen0NavProp>();

  const [selectedFilterId, setSelectedFilterId] = useState<number>(1);
  const [sliderValue, setSliderValue] = useState<number>(8900);
  const [returnRate, setReturnRate] = useState<number>(12);
  const [tenure, setTenure] = useState<number>(10);
  const [focusId, setFocusId] = useState<string>('');
  const [totalInvested, setTotalInvested] = useState<number>(0);
  const [futureValue, setFutureValue] = useState<number>(0);
  const [returns, setReturns] = useState<number>(0);
  const [chartData, setChartData] = useState<
    Array<{ value: number; color: string; title: string }>
  >([
    { value: 0, color: '#1877F2', title: 'Invested' },
    { value: 0, color: '#5BB190', title: 'Returns' },
  ]);

  useEffect(() => {
    calculateInvestment();
  }, [selectedFilterId, sliderValue, returnRate, tenure]);

  useEffect(() => {
    setChartData([
      { value: totalInvested, color: '#1877F2', title: 'Invested' },
      { value: futureValue, color: '#5BB190', title: 'Returns' },
    ]);
  }, [totalInvested, futureValue]);

  // handing go back
  const _goBack = () => {
    navigation.goBack();
  };
  //Function to handle the filter
  const _handleSelectFilter = (id: number) => {
    setSelectedFilterId(id);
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
      setSliderValue(to_string_value);
    } else if (type == 2) {
      setReturnRate(to_string_value);
    } else {
      setTenure(to_string_value);
    }
  };

  function _handleChangeValue(type: number, value: number) {
    const to_string_value = value.toString();
    if (type == 1) {
      setSliderValue(to_string_value);
    } else if (type == 2) {
      setReturnRate(to_string_value);
    } else if (type == 3) {
      setTenure(to_string_value);
    }
  }

  function calculateSIP(P: number, annualRate: number, tenureYears: number) {
    const r = Math.pow(1 + annualRate / 100, 1 / 12) - 1;
    const n = tenureYears * 12; // total months
    const future = P * (((Math.pow(1 + r, n) - 1) / r) * (1 + r));

    const invested = P * n;
    const earned = future - invested;
    return {
      invested: Math.round(invested),
      future: Math.round(future),
      earned: Math.round(earned),
    };
  }

  function calculateLumpsum(L: number, annualRate: number, tenureYears: number) {
    const r = annualRate / 100;
    const future = L * Math.pow(1 + r, tenureYears);
    const earned = future - L;

    return {
      invested: Math.round(L),
      future: Math.round(future),
      earned: Math.round(earned),
    };
  }

  const calculateInvestment = () => {
    let result;
    const P = parseFloat(sliderValue) || 0;
    const r = parseFloat(returnRate) || 0;
    const t = parseInt(tenure) || 0;

    if (selectedFilterId === 1) {
      result = calculateSIP(P, r, t);
    } else {
      result = calculateLumpsum(P, r, t);
    }

    setTotalInvested(result.invested);
    setFutureValue(result.future);
    setReturns(result.earned);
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
            <View style={[Styles.flexOne, Styles.paddingTop20, Styles.paddingHorizontal16]}>
              <View style={[Styles.justifyFlexStart, Styles.rowCenter, Styles.marginBottom16]}>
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
                  SIP Calculator
                </Text>
              </View>

              <View style={[Styles.marginBottom16]}>
                <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={[Styles.rowCenter]}
                >
                  {FILTER_ITEMS.map((item, index) => {
                    return (
                      <TouchableOpacity
                        key={index}
                        activeOpacity={CONSTANTS.activeOpacity}
                        style={[
                          Styles.borderWidth1,
                          item.id == selectedFilterId
                            ? Styles.borderColorPrimary
                            : Styles.borderColorWhite,
                          item.id == selectedFilterId
                            ? Styles.backgroundColorLightLavendar
                            : Styles.backgroundColorWhiteOpacity70,
                          Styles.marginRight8,
                          Styles.paddingVertical8,
                          Styles.paddingHorizontal16,
                          Styles.borderRadius32,
                        ]}
                        onPress={() => _handleSelectFilter(item.id)}
                      >
                        <Text
                          style={[
                            Styles.fontSize14,
                            Styles.lineHeight24,
                            Styles.colorCynder,
                            Styles.rubikRegular,
                          ]}
                        >
                          {item.name}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </ScrollView>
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
                    {selectedFilterId == 1 ? ' Monthly SIP amount' : 'Lumpsum amount'}
                  </Text>

                  <View>
                    <SliderTextInput
                      id="slider_value"
                      prefix={'₹'}
                      suffix={null}
                      value={_formatToRupees(sliderValue)}
                      isMandatory={true}
                      inputRef={sliderValueRef}
                      editable={true}
                      focusId={focusId}
                      secureTextEntry={false}
                      maxLength={10}
                      keyboardType="number-pad"
                      autoCapitalize="none"
                      autoFocus={false}
                      onBlur={() => _onBlurAnimation()}
                      onFocus={() => _onFocusAnimation('sliderValue')}
                      onChangeText={(val) => setSliderValue(val)}
                      onSubmitEditing={() => sliderValueRef.current?.focus()}
                    />
                  </View>
                </View>
                <SliderComponent
                  type={3}
                  value={sliderValue}
                  onValueChange={(val) => _handleSlider(1, val)}
                  onValueVaries={(val) => _handleChangeValue(1, val)}
                  slider_height={8}
                  step={100}
                  slider_width={328}
                  min={100}
                  max={20000}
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
                      id="return_rate"
                      prefix={null}
                      suffix={'%'}
                      value={returnRate.toString()}
                      isMandatory={true}
                      inputRef={returnRateRef}
                      editable={true}
                      focusId={focusId}
                      secureTextEntry={false}
                      maxLength={3}
                      keyboardType="number-pad"
                      autoCapitalize="none"
                      autoFocus={false}
                      onBlur={() => _onBlurAnimation()}
                      onFocus={() => _onFocusAnimation('returnRate')}
                      onChangeText={(val) => setReturnRate(val)}
                      onSubmitEditing={() => returnRateRef.current?.focus()}
                    />
                  </View>
                </View>
                <SliderComponent
                  type={3}
                  value={returnRate}
                  onValueChange={(val) => _handleSlider(2, val)}
                  onValueVaries={(val) => _handleChangeValue(2, val)}
                  slider_height={8}
                  step={1}
                  slider_width={328}
                  min={1}
                  max={20}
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
                    Tenure
                  </Text>

                  <View>
                    <SliderTextInput
                      id="tenure"
                      prefix={null}
                      suffix={'Yrs'}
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
                <SliderComponent
                  type={3}
                  value={tenure}
                  onValueChange={(val) => _handleSlider(3, val)}
                  onValueVaries={(val) => _handleChangeValue(3, val)}
                  slider_height={8}
                  step={1}
                  slider_width={328}
                  min={1}
                  max={50}
                />
              </>

              <View
                style={[
                  Styles.borderWidth1,
                  Styles.borderColorWhite,
                  Styles.borderRadius24,
                  Styles.padding16,
                ]}
              >
                <Text
                  style={[
                    Styles.fontSize14,
                    Styles.lineHeight20,
                    Styles.colorCynder,
                    Styles.rubikMedium,
                  ]}
                >
                  Investment vs returns
                </Text>

                <View
                  style={[
                    Styles.borderWidth1,
                    Styles.borderRadius24,
                    Styles.borderColorWhite,
                    Styles.marginTop16,
                    Styles.backgroundColorWhiteOpacity50,
                    Styles.paddingVertical16,
                    Styles.paddingHorizontal24,
                  ]}
                >
                  <Text
                    style={[
                      Styles.fontSize12,
                      Styles.lineHeight16,
                      Styles.colorIronSideGrey,
                      Styles.rubikRegular,
                    ]}
                  >
                    Total value of investment
                  </Text>

                  <Text
                    style={[
                      Styles.fontSize14,
                      Styles.lineHeight20,
                      Styles.colorSeaGreen,
                      Styles.rubikMedium,
                    ]}
                  >
                    ₹{_formatToRupees(futureValue.toFixed(0))}
                  </Text>

                  <View style={[Styles.flexOne, Styles.marginTop8]}>
                    <CircleChart data={chartData} />
                  </View>

                  <View
                    style={[
                      Styles.rowCenter,
                      Styles.flexOne,
                      Styles.spaceBetween,
                      Styles.paddingTop24,
                    ]}
                  >
                    {chartData.map((item, index) => {
                      return (
                        <View key={index} style={[Styles.rowCenter]}>
                          <View
                            style={[
                              Styles.heightWidth6,
                              Styles.borderRadius8,
                              { backgroundColor: item.color },
                              Styles.marginRight4,
                            ]}
                          />
                          <Text
                            style={[
                              Styles.fontSize10,
                              Styles.lineHeight12,
                              Styles.colorIronSideGrey,
                              Styles.rubikRegular,
                              Styles.marginRight8,
                            ]}
                          >
                            {item.title}
                          </Text>
                          <Text
                            style={[
                              Styles.fontSize10,
                              Styles.lineHeight12,
                              Styles.colorCynder,
                              Styles.rubikRegular,
                            ]}
                          >
                            ₹
                            {item.title == 'Invested'
                              ? _formatToRupees(totalInvested.toFixed(0))
                              : _formatToRupees(returns.toFixed(0))}
                          </Text>
                        </View>
                      );
                    })}
                  </View>
                </View>
              </View>
            </View>
          </ScrollView>
        </ImageBackground>
      </View>
    </SafeAreaView>
  );
};

export default SipCalculators;
