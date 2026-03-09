/* File : goal-detail.tsx
 * Description : goal detail
 * Author URI : https://evoqins.com
 * Integrations : @react-navigation/stack,@react-navigation/native,react-native-linear-gradient,react-native-encrypted-storage
 * Version : v1.1
 */

import React, { useEffect, useRef, useState } from 'react';
import { View, StatusBar, ScrollView, ImageBackground, Text, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// manual import
import { Styles, COLORS } from '../../../Theme';
import { myEdges } from '../../../Helper/type-models';
import Images from '../../../Assets/Images';
import HeaderTab from '../../Components/Tabs/header-tab';
import { StackNavigationProp } from '@react-navigation/stack';
import { CustomTextInput } from '../../Components/TextInputs';
import { PrimaryButton } from '../../Components/Buttons';
import { useNavigation } from '@react-navigation/native';
import { _formatToRupees } from '../../../Helper/converter';

// define types
type RootStackParamList = Record<string, undefined>;

// define navigation type
type Screen0NavProp = StackNavigationProp<RootStackParamList, 'goal-detail'>;

// Define the type for component props
type GoalDetailRouteProps = {
  data: object;
  continue_plan?: boolean;
};
const GoalDetail: React.FC = (props: GoalDetailRouteProps) => {
  // navigation declarations
  const navigation = useNavigation<Screen0NavProp>();

  // useRef variables
  const goalAmountRef = useRef<TextInput>(null);
  const downpaymentRef = useRef<TextInput>(null);
  const tenureRef = useRef<TextInput>(null);

  const continuePlan: boolean = props.route.params?.continue_plan ?? false;

  const [apiLoading, setApiLoading] = useState<boolean>(false);
  const [goalData, setGoalData] = useState<any>(props.route.params?.data[0]);
  const [goalAmount, setGoalAmount] = useState<string>('');
  const [goalAmountError, setGoalAmountError] = useState<string>('');
  const [downpayment, setDownpayment] = useState<string>('');
  const [downpaymentError, setDownpaymentError] = useState<string>('');
  const [tenure, setTenure] = useState<string>('');
  const [tenureError, setTenureError] = useState<string>('');
  const [focusId, setFocusId] = useState<string>('');

  useEffect(() => {
    setGoalData(props.route.params?.data[0]);
  }, [props.route.params?.data]);

  useEffect(() => {
    if (continuePlan) {
      setGoalAmount('5000000');
      setDownpayment('40');
      setTenure('10');
    }
  }, [continuePlan]);

  useEffect(() => {
    setGoalAmountError('');
  }, [goalAmount]);

  useEffect(() => {
    setDownpaymentError('');
  }, [downpayment]);

  useEffect(() => {
    setTenureError('');
  }, [tenure]);

  // Function - handle blur
  const _onBlurAnimation = () => {
    setFocusId('');
  };

  // Function - focus
  const _onFocusAnimation = (val: string) => {
    setFocusId(val);
  };

  const _validation = () => {
    if (goalAmount.length == 0) {
      setGoalAmountError('Please enter the amount');
      return false;
    } else if (downpayment.length == 0) {
      setDownpaymentError('Please enter the value');
      return false;
    } else if (tenure.length == 0) {
      setTenureError('Please enter the tenure');
      return false;
    }
    return true;
  };

  // configure-pin API
  async function _handlePrimaryButton() {
    setApiLoading(true);
    const is_valid = _validation();
    if (is_valid == true) {
      setTimeout(() => {
        setApiLoading(false);
        navigation.navigate('goal-summary', {
          data: goalData,
        });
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
            <View style={[Styles.flexOne, Styles.paddingTop20, Styles.paddingHorizontal16]}>
              <HeaderTab
                navigationEnabled={true}
                type={1}
                icon={false}
                screen_name={'Invest in your goal'}
              />
              <View
                style={[
                  Styles.marginTop8,
                  Styles.backgroundColorWhiteOpacity50,
                  Styles.borderWidth1,
                  Styles.borderColorWhite,
                  Styles.borderRadius20,
                  Styles.padding16,
                  Styles.marginBottom24,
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

              <View>
                <CustomTextInput
                  id="goal_amount"
                  prefix={'₹'}
                  suffix={null}
                  label="Cost of Dream House"
                  value={goalAmount ?? ''}
                  amountFormatted={true}
                  inputRef={goalAmountRef}
                  error={goalAmountError}
                  placeHolder="50,00,000"
                  editable={true}
                  focusId={focusId}
                  secureTextEntry={false}
                  returnKeyType="next"
                  maxLength={9}
                  keyboardType="number-pad"
                  autoCapitalize="none"
                  autoFocus={false}
                  onChangeText={(val) => setGoalAmount(val)}
                  onBlur={() => _onBlurAnimation()}
                  onFocus={() => _onFocusAnimation('goalAmount')}
                  autoCompleteType="none"
                  onSubmitEditing={() => downpaymentRef.current?.focus()}
                />
              </View>

              <View style={[Styles.marginTop16]}>
                <CustomTextInput
                  id="downpayment"
                  prefix={null}
                  suffix={'%'}
                  label="Downpayment Required"
                  value={downpayment}
                  inputRef={downpaymentRef}
                  error={downpaymentError}
                  placeHolder="23"
                  editable={true}
                  focusId={focusId}
                  secureTextEntry={false}
                  returnKeyType="next"
                  maxLength={3}
                  keyboardType="number-pad"
                  autoCapitalize="none"
                  autoFocus={false}
                  onChangeText={(val) => setDownpayment(val)}
                  onBlur={() => _onBlurAnimation()}
                  onFocus={() => _onFocusAnimation('downpayment')}
                  autoCompleteType="none"
                  onSubmitEditing={() => downpaymentRef.current?.focus()}
                />
              </View>

              <View style={[Styles.marginTop16]}>
                <CustomTextInput
                  id="buy_house"
                  prefix={null}
                  suffix={tenure > 1 ? 'Year(s)' : 'Year'}
                  label="Buy House In"
                  value={tenure}
                  inputRef={tenureRef}
                  error={tenureError}
                  placeHolder="10"
                  editable={true}
                  focusId={focusId}
                  maxLength={2}
                  secureTextEntry={false}
                  returnKeyType="done"
                  keyboardType="number-pad"
                  autoCapitalize="words"
                  autoFocus={false}
                  onChangeText={(val) => setTenure(val)}
                  onBlur={() => _onBlurAnimation()}
                  onFocus={() => _onFocusAnimation('citizenship')}
                  autoCompleteType="none"
                  onSubmitEditing={() => tenureRef.current?.focus()}
                />
              </View>
            </View>
          </ScrollView>
          <View style={[Styles.marginTop16, Styles.paddingHorizontal16, Styles.paddingBottom24]}>
            <PrimaryButton
              loading={apiLoading}
              type={2}
              disabled={false}
              onPress={() => _handlePrimaryButton()}
              label={'Continue'}
            />
          </View>
        </ImageBackground>
      </View>
    </SafeAreaView>
  );
};

export default GoalDetail;
