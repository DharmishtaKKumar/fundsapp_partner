import React, { useEffect } from 'react';
import { Image, LogBox, Platform, TouchableOpacity, View, Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import Orientation from 'react-native-orientation-locker';
import EncryptedStorage from 'react-native-encrypted-storage';
import Toast, { BaseToast } from 'react-native-toast-message';
// import { GoogleSignin } from '@react-native-google-signin/google-signin';
// import OneSignal from 'react-native-onesignal';

// navigation import
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator, TransitionPresets } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { PlatformPressable } from '@react-navigation/elements';
import { Introduction } from '../Src/Container/Introduction';
import {
  ApplicationSubmitted,
  ConfirmEmailPhone,
  RegistrationForm,
  SetPin,
  Signup,
  Unlock,
  VerifyOtp,
  VerifyPin,
} from '../Src/Container/Auth';
import { COLORS, CONSTANTS, Styles } from '../Theme';
import TabElement from './Tabs/tab-element';
import { BlurView } from '@sbaiahmed1/react-native-blur';
// import * as Sentry from '@sentry/react-native';

import { createIconSetFromIcoMoon } from 'react-native-vector-icons';
import icoMoonConfig from '../Assets/Icomoon/selection.json';
import { Store } from '../Store';
import { Home } from '../Src/Container/Home';
import { RiskProfile, RiskProfileLanding, RiskProfileList } from '../Src/Container/RiskProfile';
import { BasketDetails, GoalDetail, GoalSummary, SetSip } from '../Src/Container/Goals';
import { FundDetail, SearchFund } from '../Src/Container/Funds';
import {
  Clients,
  ClientDetails,
  InvestmentDetails,
  AddClient,
  PreviousRiskProfile,
} from '../Src/Container/Clients';
import {
  ConfirmSwitchDetail,
  Investment,
  PortfolioDetail,
  SwitchFundDetail,
  SwitchFunds,
  SwpDetail,
  Withdraw,
  WithdrawDetail,
} from '../Src/Container/Portfolio';
import {
  AddAddress,
  AddArnDetails,
  AddEmailAddress,
  AddMobileNumber,
  AddNominee,
  BankDetails,
  BankVerified,
  ConfirmPan,
  DigiLocker,
  Esign,
  InitialKycStep,
  KycComplete,
  KycSteps,
  LinkBank,
  NomineeDetails,
  PanVerification,
  PersonalInfo,
  SelectBank,
} from '../Src/Container/Kyc';
import {
  AppSettings,
  Brochures,
  CampaignDetails,
  Campaigns,
  CardPreview,
  DigitalCards,
  LeaderBoard,
  NFO,
  PersonalDetails,
  Profile,
} from '../Src/Container/Profile';
import {
  AboutUs,
  BankMandate,
  BankMandateDetails,
  ChangePin,
  ChatWIthUs,
  EditNominee,
  ExternalFund,
  NeedHelp,
  Notification,
  OrderDetail,
  OrderList,
  PrivacyPolicy,
  RaiseTicket,
  RaiseTicketSuccess,
  Report,
  ReportDetails,
  RetirementCalculators,
  SipCalculators,
  SIPdate,
  SIPList,
  SwpCalculators,
  SWPList,
  TermsCondition,
  TicketDetail,
  Tickets,
  TrackSip,
  TrackSipDetail,
  TrackSwpDetail,
  ViewTrainingResources,
  TrainingResourceDetail,
} from '../Src/Container/Others';
import { CreateMandate } from '../Src/Components/Other';
import FundFilters from '../Src/Container/Others/fund-filters';
import { scaleWidth } from '../Helper/responsive';
import ForgotPin from '../Src/Container/Auth/forgot-pin';
import { MfDetails, NfoDetails, Products } from '../Src/Container/Products';
import {
  HealthScore,
  HealthTracker,
  InvestmentProposals,
  ScoreDetails,
  Tools,
} from '../Src/Container/Tools';
import {
  CommissionTracker,
  PayoutReports,
  Reports,
  RevenueReports,
  SipAnalysis,
} from '../Src/Container/Reports';
import Images from '../Assets/Images';
export const Icon = createIconSetFromIcoMoon(icoMoonConfig);

// import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
// import { createDrawerNavigator } from '@react-navigation/drawer';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

type ToastProps = React.ComponentProps<typeof BaseToast>;
type CustomToastProps = ToastProps & {
  props?: {
    icon?: boolean;
  };
};

export const toastConfig = {
  /*
        Overwrite 'success' type,
        by modifying the existing `BaseToast` component
    */
  success: (props: CustomToastProps): React.ReactElement => (
    <View style={Styles.padding16}>
      {props.text1 != undefined && ( // block to avoid unwanted toast while initiating RP SDK. https://github.com/calintamas/react-native-toast-message/issues/428
        <View
          style={[
            Styles.row,
            { backgroundColor: '#2E8E63' },
            Styles.borderRadius8,
            Styles.margin8,
            Styles.height40,
            Styles.marginHorizontal16,
            {
              maxHeight: Platform.OS === 'android' ? CONSTANTS.Width65 : CONSTANTS.Width75,
              minHeight: CONSTANTS.Width48,
            },
          ]}
        >
          <BaseToast
            {...props}
            style={[
              Styles.fullHeight,
              Styles.row,
              { backgroundColor: '#2E8E63', width: scaleWidth(328) },
              { borderLeftWidth: 0 },
              // Styles.borderRadius8,
            ]}
            contentContainerStyle={[Styles.paddingHorizontal16, Styles.borderRadius8]}
            text1Style={[
              Styles.fontSize12,
              Styles.lineHeight16,
              {
                color: 'white',
                fontFamily: 'Rubik-Regular',
                fontWeight: '400',
                letterSpacing: 0.5,
              },
            ]}
            text1NumberOfLines={10}
            renderLeadingIcon={() =>
              props?.props?.icon ? (
                <View
                  style={[
                    Styles.justifyCenter,
                    Styles.paddingLeft16,
                    { backgroundColor: '#2E8E63' },
                    Styles.borderBottomLeftRadius8,
                    Styles.borderTopLeftRadius8,
                  ]}
                >
                  <Image source={Images.save_folder} style={[Styles.height16, Styles.width16]} />
                </View>
              ) : null
            }
            renderTrailingIcon={() => (
              <View
                style={[
                  Styles.justifyCenter,
                  Styles.paddingRight16,
                  { backgroundColor: '#2E8E63' },
                  Styles.borderBottomRightRadius8,
                  Styles.borderTopRightRadius8,
                ]}
              >
                <Icon name={'close'} size={CONSTANTS.Width24} color={COLORS.WHITE} />
              </View>
            )}
          />
        </View>
      )}
    </View>
  ),
  failure: (props: ToastProps): React.ReactElement => (
    <View style={Styles.padding16}>
      <View
        style={[
          Styles.row,
          Styles.borderRadius8,
          Styles.margin8,
          Styles.marginHorizontal16,
          {
            maxHeight: Platform.OS === 'android' ? CONSTANTS.Width68 : CONSTANTS.Width75,
            minHeight: CONSTANTS.Width52,
          },
        ]}
      >
        <BaseToast
          {...props}
          style={[
            Styles.fullHeight,
            Styles.row,
            { borderLeftWidth: 0, backgroundColor: 'red', width: scaleWidth(328) },
            Styles.borderRadius8,
          ]}
          contentContainerStyle={[
            { backgroundColor: 'red' },
            Styles.paddingVertical8,
            Styles.borderRadius8,
          ]}
          text1Style={[
            Styles.fontSize12,
            Styles.lineHeight16,
            { color: 'white', fontFamily: 'Rubik-Regular', fontWeight: '400', letterSpacing: 0.5 },
          ]}
          text1NumberOfLines={10}
          renderTrailingIcon={() => (
            <View
              style={[
                Styles.justifyCenter,
                Styles.paddingRight16,
                Styles.borderTopRightRadius8,
                Styles.borderBottomRightRadius8,
                { backgroundColor: 'red' },
              ]}
            >
              <Icon name={'close'} size={CONSTANTS.Width24} color={COLORS.WHITE} />
            </View>
          )}
        />
      </View>
    </View>
  ),
  null: (_props: ToastProps): React.ReactElement => (
    <View
      style={[
        Styles.row,
        Styles.borderRadius8,
        Styles.margin8,
        Styles.height48,
        Styles.marginHorizontal16,
        Styles.backgroundColorRed,
      ]}
    />
  ),
};

// INLINE - bottom tab component
function Tabs() {
  const navigation = useNavigation<any>();
  return (
    <View style={{ flex: 1 }}>
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarShowLabel: false,
          tabBarHideOnKeyboard: true,

          tabBarStyle: {
            height: 76,
            backgroundColor: 'transparent',
            borderTopColor: '#FFFFFF',
            borderTopWidth: 1,
            borderTopLeftRadius: CONSTANTS.Width12,
            borderTopRightRadius: CONSTANTS.Width12,
            overflow: 'hidden',
            position: 'absolute',
          },

          tabBarButton: (props) => (
            <PlatformPressable {...props} android_ripple={{ color: 'transparent' }} />
          ),

          tabBarBackground: () => (
            <BlurView
              style={[Styles.fullHeight, Styles.fullWidth]}
              blurType="light"
              blurAmount={3.5}
            />
          ),
        }}
      >
        <Tab.Screen
          name="home"
          component={Home}
          options={() => ({
            tabBarIcon: ({ focused }) => <TabElement index={0} isFocused={focused} />,
          })}
        />
        <Tab.Screen
          name="clients"
          component={Clients}
          options={() => ({
            tabBarIcon: ({ focused }) => <TabElement index={1} isFocused={focused} />,
          })}
        />
        <Tab.Screen
          name="products"
          component={Products}
          options={() => ({
            tabBarIcon: ({ focused }) => <TabElement index={2} isFocused={focused} />,
          })}
        />
        <Tab.Screen
          name="tools"
          component={Tools}
          options={() => ({
            tabBarIcon: ({ focused }) => <TabElement index={3} isFocused={focused} />,
          })}
        />
        <Tab.Screen
          name="reports"
          component={Reports}
          options={() => ({
            tabBarIcon: ({ focused }) => <TabElement index={4} isFocused={focused} />,
          })}
        />
        {/* <Tab.Screen
        name="mf-loan"
        component={Test}
        options={() => ({
          tabBarIcon: ({ focused }) => <TabElement index={4} isFocused={focused} />,
        })}
      /> */}
      </Tab.Navigator>
      {/* <TouchableOpacity
        activeOpacity={0.8}
        onPress={() => navigation.navigate('need-help')}
        style={{
          position: 'absolute',
          right: 16,
          bottom: 92,
          paddingHorizontal: 16,
          paddingVertical: 12,
          borderRadius: 24,
          backgroundColor: COLORS.PRIMARY_COLOR,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.2,
          shadowRadius: 4,
          elevation: 6,
        }}
      >
        <Text style={[Styles.rubikMedium, Styles.fontSize12, { color: COLORS.PURE_WHITE }]}>
          Need Help?
        </Text>
      </TouchableOpacity> */}
    </View>
  );
}

interface AuthContextProps {
  logIn: () => void;
  signIn: (isPan?: boolean) => void;
  unlock: () => void;
  lock: () => void;
}

export const AuthContext = React.createContext<AuthContextProps | null>();

// INLINE COMPONENT - Sign up
function SignUpStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="signup"
        component={Signup}
        options={{
          headerShown: false,
          ...TransitionPresets.SlideFromRightIOS,
        }}
      />
      <Stack.Screen
        name="verify-otp"
        component={VerifyOtp}
        options={{
          headerShown: false,
          ...TransitionPresets.SlideFromRightIOS,
        }}
      />
      <Stack.Screen
        name="verify-pin"
        component={VerifyPin}
        options={{
          headerShown: false,
          ...TransitionPresets.SlideFromRightIOS,
        }}
      />
      <Stack.Screen
        name="set-pin"
        component={SetPin}
        options={{
          headerShown: false,
          ...TransitionPresets.SlideFromRightIOS,
        }}
      />
      <Stack.Screen
        name="registration-form"
        component={RegistrationForm}
        options={{
          headerShown: false,
          ...TransitionPresets.SlideFromRightIOS,
        }}
      />
      <Stack.Screen
        name="application-submitted"
        component={ApplicationSubmitted}
        options={{
          headerShown: false,
          ...TransitionPresets.SlideFromRightIOS,
        }}
      />
      <Stack.Screen
        name="riskProfile"
        component={RiskProfile}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="riskProfileList"
        component={RiskProfileList}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="riskProfileLanding"
        component={RiskProfileLanding}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="confirm-email-phone"
        component={ConfirmEmailPhone}
        options={{
          headerShown: false,
        }}
      />
    </Stack.Navigator>
  );
}

// INLINE - onboard stack
function IntroductionStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="onboarding"
        component={Introduction}
        options={{
          headerShown: false,
        }}
      />
    </Stack.Navigator>
  );
}

// Unlock
function UnlockStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="unlock"
        component={Unlock}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="set-pin"
        component={SetPin}
        options={{
          headerShown: false,
          ...TransitionPresets.SlideFromRightIOS,
        }}
      />
      <Stack.Screen
        name="verify-otp"
        component={VerifyOtp}
        options={{
          headerShown: false,
          ...TransitionPresets.SlideFromRightIOS,
        }}
      />
      <Stack.Screen
        name="forgot-pin"
        component={ForgotPin}
        options={{
          headerShown: false,
          ...TransitionPresets.SlideFromRightIOS,
        }}
      />
      <Stack.Screen
        name="riskProfile"
        component={RiskProfile}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="riskProfileList"
        component={RiskProfileList}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="riskProfileLanding"
        component={RiskProfileLanding}
        options={{
          headerShown: false,
        }}
      />
    </Stack.Navigator>
  );
}

function SignInStack({ isPan }: { isPan?: boolean }) {
  return (
    <Stack.Navigator initialRouteName={isPan ? 'initial-kyc-step' : 'tabs'}>
      <Stack.Screen
        name="tabs"
        component={Tabs}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="goal-detail"
        component={GoalDetail}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="goal-summary"
        component={GoalSummary}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="basket-details"
        component={BasketDetails}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="set-sip"
        component={SetSip}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="nfo-details"
        component={NfoDetails}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="mf-detail"
        component={MfDetails}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="sip-date"
        component={SIPdate}
        options={{
          presentation: 'transparentModal',
          headerShown: false,
          ...TransitionPresets.ModalSlideFromBottomIOS,
        }}
      />
      <Stack.Screen
        name="search-fund"
        component={SearchFund}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="fund-details"
        component={FundDetail}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="client-details"
        component={ClientDetails}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="investment-details"
        component={InvestmentDetails}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="add-client"
        component={AddClient}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="previous-risk-profile"
        component={PreviousRiskProfile}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="health-tracker"
        component={HealthTracker}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="health-score"
        component={HealthScore}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="score-details"
        component={ScoreDetails}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="investment-proposal"
        component={InvestmentProposals}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="revenue-reports"
        component={RevenueReports}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="payout-reports"
        component={PayoutReports}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="sip-analysis"
        component={SipAnalysis}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="commission-tracker"
        component={CommissionTracker}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="portfolio-detail"
        component={PortfolioDetail}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="switch-funds"
        component={SwitchFunds}
        options={{
          headerShown: false,
          ...TransitionPresets.SlideFromRightIOS,
        }}
      />
      <Stack.Screen
        name="switch-fund-detail"
        component={SwitchFundDetail}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="confirm-switch-detail"
        component={ConfirmSwitchDetail}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="swp-detail"
        component={SwpDetail}
        options={{
          headerShown: false,
          ...TransitionPresets.SlideFromRightIOS,
        }}
      />
      <Stack.Screen
        name="withdraw"
        component={Withdraw}
        options={{
          headerShown: false,
        }}
      />

      <Stack.Screen
        name="initial-kyc-step"
        component={InitialKycStep}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="add-mobile-number"
        component={AddMobileNumber}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="add-email-address"
        component={AddEmailAddress}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="add-arn-details"
        component={AddArnDetails}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="pan-verification"
        component={PanVerification}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="confirm-pan"
        component={ConfirmPan}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="personal"
        component={PersonalInfo}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="kyc-steps"
        component={KycSteps}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="link-bank"
        component={LinkBank}
        options={{
          headerShown: false,
        }}
      />

      <Stack.Screen
        name="bank-verified"
        component={BankVerified}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="select-bank"
        component={SelectBank}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="bank-details"
        component={BankDetails}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="add-nominee"
        component={AddNominee}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="nominee-details"
        component={NomineeDetails}
        options={{
          presentation: 'transparentModal',
          headerShown: false,
          ...TransitionPresets.ModalSlideFromBottomIOS,
        }}
      />
      <Stack.Screen
        name="add-address"
        component={AddAddress}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="kyc-complete"
        component={KycComplete}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="digi-locker"
        component={DigiLocker}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="e-sign"
        component={Esign}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="profile"
        component={Profile}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="withdraw-detail"
        component={WithdrawDetail}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="personal-details"
        component={PersonalDetails}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="invest"
        component={Investment}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="app-settings"
        component={AppSettings}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="leaderboard"
        component={LeaderBoard}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="digital-cards"
        component={DigitalCards}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="card-preview"
        component={CardPreview}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="campaigns"
        component={Campaigns}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="campaign-details"
        component={CampaignDetails}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="brochures"
        component={Brochures}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="nfo"
        component={NFO}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="risk-profile-list"
        component={RiskProfileList}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="risk-profile-landing"
        component={RiskProfileLanding}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="order-list"
        component={OrderList}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="bank-mandate"
        component={BankMandate}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="bank-mandate-details"
        component={BankMandateDetails}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="order-detail"
        component={OrderDetail}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="create-mandate"
        component={CreateMandate}
        options={{
          presentation: 'transparentModal',
          headerShown: false,
          ...TransitionPresets.ModalSlideFromBottomIOS,
        }}
      />
      <Stack.Screen
        name="notification"
        component={Notification}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="edit-nominee"
        component={EditNominee}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="report"
        component={Report}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="report-detail"
        component={ReportDetails}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="about-us"
        component={AboutUs}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="privacy-policy"
        component={PrivacyPolicy}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="terms-condition"
        component={TermsCondition}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="track-sip"
        component={TrackSip}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="swp-list"
        component={SWPList}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="track-swp-detail"
        component={TrackSwpDetail}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="sip-list"
        component={SIPList}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="track-sip-detail"
        component={TrackSipDetail}
        options={{
          headerShown: false,
        }}
      />

      <Stack.Screen
        name="fund-filters"
        component={FundFilters}
        options={{
          presentation: 'transparentModal',
          headerShown: false,
          ...TransitionPresets.ModalSlideFromBottomIOS,
        }}
      />

      <Stack.Screen
        name="sip-calculator"
        component={SipCalculators}
        options={{
          headerShown: false,
        }}
      />

      <Stack.Screen
        name="retirement-calculator"
        component={RetirementCalculators}
        options={{
          headerShown: false,
        }}
      />

      <Stack.Screen
        name="swp-calculator"
        component={SwpCalculators}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="external-fund"
        component={ExternalFund}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="need-help"
        component={NeedHelp}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="view-training-resources"
        component={ViewTrainingResources}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="training-resource-detail"
        component={TrainingResourceDetail}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="tickets"
        component={Tickets}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="ticket-detail"
        component={TicketDetail}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="raise-ticket"
        component={RaiseTicket}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="raise-ticket-success"
        component={RaiseTicketSuccess}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="change-pin"
        component={ChangePin}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="chat"
        component={ChatWIthUs}
        options={{
          headerShown: false,
        }}
      />
    </Stack.Navigator>
  );
}

const App: React.FC = () => {
  // Sentry.init({
  //   dsn: 'https://70e3e585446da2cd1eaa35cffecd497b@o4510198810148864.ingest.us.sentry.io/4510198820765696',
  //   enableNative: true,
  //   debug: true,
  //   enableAutoSessionTracking: true,
  //   tracesSampleRate: 1.0, // optional but useful for performance
  // });

  // OneSignal.initialize("4664db0e-2544-4ab6-a23f-7461fd345d43");

  useEffect(() => {
    // GoogleSignin.configure({
    //   webClientId: '733117472969-na4c80todeuicsi9cg3pqnf1u52q3b06.apps.googleusercontent.com',
    //   offlineAccess: true,
    // });
  }, []);

  useEffect(() => {
    // Suppress all warnings (use with caution)
    LogBox.ignoreAllLogs(true);
    LogBox.ignoreLogs(['Animated: `useNativeDriver`']);
  }, []);

  const [state, dispatch] = React.useReducer(
    (prevState: any, action: any) => {
      switch (action.type) {
        case 'RESTORE_TOKEN':
          return {
            ...prevState,
            userToken: action.token,
            isUpdation: false,
            isLoading: false,
            appInstallationStatus: action.appInstallationStatus,
            unlock: false,
          };
        case 'UNLOCK':
          return {
            ...prevState,
            userToken: action.token,
            isUpdation: false,
            isLoading: false,
            appInstallationStatus: true,
            unlock: action.unlock,
          };
        case 'LOCK':
          console.log('[Reducer] LOCK action dispatched');
          return {
            ...prevState,
            userToken: action.token,
            isUpdation: false,
            isLoading: false,
            appInstallationStatus: true,
            unlock: false,
          };
        case 'SIGN_IN':
          return {
            ...prevState,
            userToken: action.token,
            isUpdation: false,
            isLoading: false,
            appInstallationStatus: true,
            unlock: true,
            isPan: action.isPan ?? false,
          };
        case 'SIGN_OUT':
          return {
            ...prevState,
            userToken: null,
            isLoading: false,
            isUpdation: false,
            appInstallationStatus: true,
            unlock: action.unlock,
          };
        case 'UPDATION':
          return {
            ...prevState,
            userToken: null,
            isLoading: false,
            isUpdation: true,
            loadingCompleted: true,
            appInstallationStatus: true,
            unlock: false,
          };
      }
    },
    {
      isLoading: true,
      isUpdation: false,
      userToken: null,
      appInstallationStatus: false,
      unlock: false,
    },
  );

  useEffect(() => {
    Orientation.lockToPortrait(); // device orientation lock
    const bootstrapAsync = async () => {
      let user_token = null;
      let app_installation_status = null;
      try {
        app_installation_status = await EncryptedStorage.getItem('@NEW_USER');
        user_token = await EncryptedStorage.getItem('@REFRESH_TOKEN');

        // ===== NEW: rehydrate the access token into Redux so API calls work after a cold start =====
        // (EncryptedStorage persists across close/reopen and is cleared only on uninstall / clear-data)
        const access_token = await EncryptedStorage.getItem('@ACCESS_TOKEN');
        if (access_token) {
          Store.dispatch({ type: 'SIGN_IN', payload: access_token });
        }

        if (app_installation_status == null && user_token == null) {
          dispatch({ type: 'RESTORE_TOKEN', appInstallationStatus: null });
        } else {
          if (user_token != null) {
            dispatch({ type: 'UNLOCK', unlock: false, token: user_token });
          } else {
            dispatch({ type: 'SIGN_OUT', token: null, unlock: true });
          }
        }
      } catch (error) {
        console.log('Encrypted Storage Error :: ', error);
      }
    };
    bootstrapAsync();
  }, []);

  const authContext = React.useMemo(
    () => ({
      unlock: async () => {
        const refresh_token = await EncryptedStorage.getItem('@REFRESH_TOKEN');
        console.log('refresh_token |', refresh_token);

        dispatch({ type: 'UNLOCK', unlock: true, token: refresh_token });
      },
      signIn: async (isPan = false) => {
        console.log('signed in');

        const auth_token = await Store.getState().Reducer.ACCESS_TOKEN;
        dispatch({ type: 'SIGN_IN', token: auth_token, isPan });
      },
      signOut: async () => {
        try {
          await EncryptedStorage.removeItem('@REFRESH_TOKEN');
          await EncryptedStorage.removeItem('@BIOMETRIC_KEY');
          await EncryptedStorage.setItem('@NEW_USER', 'true');
          dispatch({ type: 'SIGN_OUT', token: null, unlock: true });
        } catch (error) {
          console.log('error:', error);

          console.log('error occur to clear EncryptedStorage');
        }
      },
      lock: async () => {
        const refresh_token = await EncryptedStorage.getItem('@REFRESH_TOKEN');
        dispatch({ type: 'LOCK', unlock: false, token: refresh_token });
      },
    }),
    [],
  );

  // Function - clear all
  async function _clearAll(): Promise<void> {
    try {
      // Clear Store and Async storage
    } catch (error) {
      console.log('error occur to clear EncryptedStorage and redux', error);
    }
  }

  console.log('[App Render] State:', JSON.stringify(state));

  return (
    <SafeAreaProvider>
      <AuthContext.Provider value={authContext}>
        <NavigationContainer>
          {state.isLoading == false &&
            (state.appInstallationStatus == null ? (
              <IntroductionStack />
            ) : state.unlock == true ? (
              state.userToken == null ? (
                <SignUpStack />
              ) : (
                <SignInStack isPan={state.isPan} />
              )
            ) : (
              <UnlockStack />
            ))}
        </NavigationContainer>

        <Toast
          position="bottom"
          bottomOffset={20}
          config={toastConfig}
          autoHide={true}
          swipeable={false}
          onPress={() => {
            Toast.hide();
          }}
        />
      </AuthContext.Provider>
    </SafeAreaProvider>
  );
};
export default App;
