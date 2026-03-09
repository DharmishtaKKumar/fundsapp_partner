/* File : client-details.tsx
 * Description : Client details screen (summary, tabs, profile & KYC)
 * Version : v1.0
 */

import React, { useState } from 'react';
import {
  View,
  StatusBar,
  ScrollView,
  ImageBackground,
  Text,
  TouchableOpacity,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';

import { Styles, COLORS, CONSTANTS } from '../../../Theme';
import { myEdges } from '../../../Helper/type-models';
import Images from '../../../Assets/Images';
import Icon from '../../../Assets/icon';
import { Icon as IcoMoonIcon } from '../../../Navigator/router';
import { ClientCard } from '../../Components/Cards';
import type { ClientCardData } from '../../Components/Cards/client-card';

type ClientDetailsParams = {
  'client-details': { client: ClientCardData };
};

const TABS = [
  { key: 'profile', label: 'Profile & KYC details' },
  { key: 'orders', label: 'Orders' },
  { key: 'sip', label: 'SIP' },
  { key: 'Investments with goals', label: 'Investments with goals' },
  { key: 'Standalone investments ', label: 'Standalone investments' },
  { key: 'Risk profile', label: 'Risk profile' },
];

// Mock profile & nationality data (keyed by client id for demo)
const MOCK_PROFILE: Record<
  number,
  {
    email: string;
    phone: string;
    pan: string;
    gender: string;
    maritalStatus: string;
    citizenship: string;
    sourceOfIncome: string;
    annualIncome: string;
    occupation: string;
    joinedOn: string;
  }
> = {
  1: {
    email: 'rameshraje7@gmailcom',
    phone: '+96 6785678822',
    pan: 'ABCDA123T',
    gender: 'Male',
    maritalStatus: 'Single',
    citizenship: 'India',
    sourceOfIncome: '₹7,920 Cr',
    annualIncome: '₹2,00,000',
    occupation: 'Business',
    joinedOn: '23 Jan 2025',
  },
  2: {
    email: 'priya@example.com',
    phone: '+91 9876543210',
    pan: 'XYZPQ5678K',
    gender: 'Female',
    maritalStatus: 'Married',
    citizenship: 'India',
    sourceOfIncome: 'Salary',
    annualIncome: '₹5,00,000',
    occupation: 'Employee',
    joinedOn: '15 Dec 2024',
  },
  3: {
    email: 'vikram@example.com',
    phone: '+91 9123456789',
    pan: 'LMNOP9012G',
    gender: 'Male',
    maritalStatus: 'Single',
    citizenship: 'India',
    sourceOfIncome: 'Business',
    annualIncome: '₹15,00,000',
    occupation: 'Business',
    joinedOn: '10 Nov 2024',
  },
};

const DEFAULT_PROFILE = {
  email: '—',
  phone: '—',
  pan: '—',
  gender: '—',
  maritalStatus: '—',
  citizenship: 'India',
  sourceOfIncome: '—',
  annualIncome: '—',
  occupation: '—',
  joinedOn: '—',
};

// Mock address, bank & nominee (keyed by client id)
const MOCK_ADDRESS: Record<
  number,
  {
    citizenship: string;
    addressLine1: string;
    addressLine2: string;
    city: string;
    state: string;
    pincode: string;
  }
> = {
  1: {
    citizenship: 'India',
    addressLine1: '123 Maple Avenue',
    addressLine2: 'Bangalore',
    city: 'Bangalore',
    state: 'Karnataka',
    pincode: '560062',
  },
  2: {
    citizenship: 'India',
    addressLine1: '45 Park Street',
    addressLine2: 'Mumbai',
    city: 'Mumbai',
    state: 'Maharashtra',
    pincode: '400001',
  },
  3: {
    citizenship: 'India',
    addressLine1: '78 Sector Road',
    addressLine2: 'Delhi',
    city: 'New Delhi',
    state: 'Delhi',
    pincode: '110001',
  },
};

const MOCK_BANK: Record<
  number,
  {
    accountNumber: string;
    accountType: string;
    bankName: string;
    ifscCode: string;
    jointAccount: string;
  }
> = {
  1: {
    accountNumber: '21********9',
    accountType: 'Savings',
    bankName: 'Baroda bank',
    ifscCode: '124568900',
    jointAccount: 'No',
  },
  2: {
    accountNumber: '45********2',
    accountType: 'Savings',
    bankName: 'HDFC Bank',
    ifscCode: 'HDFC0001234',
    jointAccount: 'No',
  },
  3: {
    accountNumber: '78********5',
    accountType: 'Current',
    bankName: 'ICICI Bank',
    ifscCode: 'ICIC0000789',
    jointAccount: 'Yes',
  },
};

const MOCK_NOMINEE: Record<
  number,
  { nomineeName: string; relationship: string; allocation: string; dob: string }
> = {
  1: {
    nomineeName: 'Ramesh Kumar',
    relationship: 'Spouse',
    allocation: '100%',
    dob: '15 Jan 1990',
  },
  2: {
    nomineeName: 'Priya Sharma',
    relationship: 'Mother',
    allocation: '100%',
    dob: '22 Mar 1965',
  },
  3: { nomineeName: 'Vikram Singh', relationship: 'Father', allocation: '50%', dob: '10 Aug 1970' },
};

const DEFAULT_ADDRESS = {
  citizenship: '—',
  addressLine1: '—',
  addressLine2: '—',
  city: '—',
  state: '—',
  pincode: '—',
};
const DEFAULT_BANK = {
  accountNumber: '—',
  accountType: '—',
  bankName: '—',
  ifscCode: '—',
  jointAccount: '—',
};
const DEFAULT_NOMINEE = { nomineeName: '—', relationship: '—', allocation: '—', dob: '—' };

// Order card data - same shape as order-list.tsx (2-3 items for client details Orders tab)
type OrderItem = {
  id: number;
  image: any;
  name: string;
  invest_type: string;
  date: string;
  amount: string;
  payment_status: string;
  order_status: string;
};

const CLIENT_ORDERS: OrderItem[] = [
  {
    id: 1,
    image: Images.house,
    name: 'Dream house',
    invest_type: 'SIP',
    date: '04 Jul 2025',
    amount: '₹5000',
    payment_status: 'Success',
    order_status: 'Success',
  },
  {
    id: 2,
    image: Images.house,
    name: 'Dream house',
    invest_type: 'LUMPSUM',
    date: '04 Jul 2025',
    amount: '₹5000',
    payment_status: 'Success',
    order_status: 'Success',
  },
  {
    id: 3,
    image: Images.custom,
    name: 'Dream car',
    invest_type: 'LUMPSUM',
    date: '24 Jul 2025',
    amount: '₹7000',
    payment_status: 'In-Progress',
    order_status: 'Success',
  },
];

// SIP tab - card data (design per provided image: icon, name, status, SIP amount, next SIP date)
type SipCardItem = {
  id: number;
  image: any;
  name: string;
  status: string;
  sipAmount: string;
  nextSipDate: string;
};

const CLIENT_SIP_FUNDS: SipCardItem[] = [
  {
    id: 1,
    image: Images.icici,
    name: 'ICICI Prudential Large Cap Fund Direct Growth',
    status: 'ACTIVE',
    sipAmount: '₹500',
    nextSipDate: '01 Sep 2025',
  },
  {
    id: 2,
    image: Images.parag,
    name: 'Parag Parikh Flexi Cap Fund Direct Growth',
    status: 'ACTIVE',
    sipAmount: '₹1,000',
    nextSipDate: '05 Sep 2025',
  },
  {
    id: 3,
    image: Images.bandhan,
    name: 'Bandhan Small Cap Fund Direct Growth',
    status: 'ACTIVE',
    sipAmount: '₹500',
    nextSipDate: '01 Sep 2025',
  },
];

function ClientDetails(): React.JSX.Element {
  const navigation = useNavigation<StackNavigationProp<ClientDetailsParams, 'client-details'>>();
  const route = useRoute<RouteProp<ClientDetailsParams, 'client-details'>>();
  const client = route.params?.client;

  const [activeTab, setActiveTab] = useState('profile');

  const profile = client
    ? MOCK_PROFILE[client.id] ?? { ...DEFAULT_PROFILE, joinedOn: '—' }
    : DEFAULT_PROFILE;
  const address = client ? MOCK_ADDRESS[client.id] ?? DEFAULT_ADDRESS : DEFAULT_ADDRESS;
  const bank = client ? MOCK_BANK[client.id] ?? DEFAULT_BANK : DEFAULT_BANK;
  const nominee = client ? MOCK_NOMINEE[client.id] ?? DEFAULT_NOMINEE : DEFAULT_NOMINEE;

  if (!client) {
    return (
      <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorPureWhite]} edges={myEdges}>
        <View style={[Styles.flexOne, Styles.center]}>
          <Text style={[Styles.rubikRegular, Styles.colorIronSideGrey]}>No client data</Text>
        </View>
      </SafeAreaView>
    );
  }

  const _goBack = () => navigation.goBack();
  const _onMenu = () => {};
  const _handleOrderDetail = () => navigation.navigate('order-detail', { sub_order_list: true });
  const _handleSipFund = (id: number) => navigation.navigate('fund-details', { id });

  // Same as order-list.tsx - OrderInfo for order card rows
  const OrderInfo = (data: { title: string; value: string; status?: boolean; end?: boolean }) => (
    <View style={[Styles.paddingTop12]}>
      <Text
        style={[
          Styles.fontSize12,
          Styles.lineHeight16,
          Styles.rubikRegular,
          Styles.colorIronSideGrey,
        ]}
      >
        {data.title}
      </Text>
      <Text
        style={[
          Styles.fontSize14,
          Styles.lineHeight20,
          Styles.rubikRegular,
          data.end === true && Styles.alignSelfFlexEnd,
          data.status
            ? data.value === 'Success'
              ? Styles.colorSeaGreen
              : data.value === 'In-Progress'
              ? Styles.colorOrangeLight
              : Styles.colorLavaRed
            : Styles.colorCynder,
        ]}
      >
        {data.value}
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorPureWhite]} edges={myEdges}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.PURE_WHITE} />

      <View style={[Styles.flexOne]}>
        <ImageBackground source={Images.bg} style={[Styles.fullWidth, Styles.fullHeight]}>
          <ScrollView
            style={[Styles.flexOne]}
            keyboardShouldPersistTaps="always"
            bounces={false}
            showsVerticalScrollIndicator={false}
            overScrollMode="never"
          >
            <View style={[Styles.flexOne, Styles.paddingTop20, Styles.paddingHorizontal16]}>
              {/* Header: back | Client Details | three-dot */}
              <View style={[Styles.rowSpaceCenter, Styles.alignItemsCenter]}>
                <View style={[Styles.rowCenter, Styles.flexOne]}>
                  <TouchableOpacity
                    activeOpacity={CONSTANTS.activeOpacity}
                    onPress={_goBack}
                    hitSlop={{ top: 10, left: 10, right: 10, bottom: 10 }}
                    style={Styles.marginRight8}
                  >
                    <Icon name="arrow-left" size={CONSTANTS.Width24} color={COLORS.BLACK} />
                  </TouchableOpacity>
                  <Text
                    style={[
                      Styles.fontSize14,
                      Styles.lineHeight20,
                      Styles.rubikMedium,
                      Styles.colorCynder,
                    ]}
                  >
                    Client Details
                  </Text>
                </View>
                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity} onPress={_onMenu}>
                  <IcoMoonIcon name="more" size={CONSTANTS.Width24} color={COLORS.CYNDER} />
                </TouchableOpacity>
              </View>

              {/* Client summary card - same as listing card */}
              <View style={Styles.marginTop16}>
                <ClientCard data={client} />
              </View>

              {/* Tabs - same look as Home Performance Insights */}
              <ScrollView
                horizontal
                keyboardShouldPersistTaps="always"
                bounces={false}
                showsHorizontalScrollIndicator={false}
                overScrollMode="never"
                contentContainerStyle={[Styles.marginTop16]}
                style={Styles.flexGrowZero}
              >
                <View style={[Styles.margin16, Styles.rowCenter]}>
                  {TABS.map((tab, index) => {
                    const isActive = activeTab === tab.key;
                    return (
                      <TouchableOpacity
                        key={tab.key}
                        activeOpacity={CONSTANTS.activeOpacity}
                        onPress={() => setActiveTab(tab.key)}
                        style={[
                          Styles.paddingHorizontal16,
                          Styles.paddingVertical8,
                          Styles.borderRadius32,
                          Styles.borderWidth2,
                          index !== TABS.length - 1 && Styles.marginRight8,
                          isActive
                            ? [Styles.borderColorPrimary, { backgroundColor: '#DFEDFF6E' }]
                            : [Styles.borderColorWhite, { backgroundColor: '#FFFFFF6E' }],
                        ]}
                      >
                        <Text
                          style={[Styles.rubicRegualr, Styles.fontSize12, Styles.colorChineseBlack]}
                        >
                          {tab.label}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>
              </ScrollView>

              {/* Profile section */}
              {activeTab === 'profile' && (
                <>
                  <Text
                    style={[
                      Styles.rubikMedium,
                      Styles.fontSize16,
                      Styles.lineHeight24,
                      Styles.colorCynder,
                      Styles.marginTop16,
                    ]}
                  >
                    Profile
                  </Text>
                  <View
                    style={[
                      Styles.marginTop12,
                      Styles.paddingVertical8,
                      { borderBottomWidth: 1, borderBottomColor: '#EEEEEE' },
                    ]}
                  >
                    <DetailPairRow
                      left={{ label: 'Name', value: client.name }}
                      right={{ label: 'Email', value: profile.email }}
                    />
                    <DetailPairRow
                      left={{ label: 'Phone number', value: profile.phone }}
                      right={{ label: 'PAN', value: profile.pan }}
                    />
                    <DetailPairRow
                      left={{ label: 'Gender', value: profile.gender }}
                      right={{ label: 'Marital status', value: profile.maritalStatus }}
                    />
                  </View>

                  <Text
                    style={[
                      Styles.rubikMedium,
                      Styles.fontSize16,
                      Styles.lineHeight24,
                      Styles.colorCynder,
                      Styles.marginTop24,
                    ]}
                  >
                    Nationality, tax & source
                  </Text>
                  <View
                    style={[
                      Styles.marginTop12,
                      Styles.paddingVertical8,
                      { borderBottomWidth: 1, borderBottomColor: '#EEEEEE' },
                    ]}
                  >
                    <DetailPairRow
                      left={{ label: 'Citizenship', value: profile.citizenship }}
                      right={{ label: 'Source of income', value: profile.sourceOfIncome }}
                    />
                    <DetailPairRow
                      left={{ label: 'Annual income', value: profile.annualIncome }}
                      right={{ label: 'Occupation', value: profile.occupation }}
                    />
                  </View>

                  {/* Address details */}
                  <Text
                    style={[
                      Styles.rubikMedium,
                      Styles.fontSize16,
                      Styles.lineHeight24,
                      Styles.colorCynder,
                      Styles.marginTop24,
                    ]}
                  >
                    Address details
                  </Text>
                  <View
                    style={[
                      Styles.marginTop12,
                      Styles.paddingVertical8,
                      { borderBottomWidth: 1, borderBottomColor: '#EEEEEE' },
                    ]}
                  >
                    <DetailPairRow
                      left={{ label: 'Citizenship', value: address.citizenship }}
                      right={{ label: 'Address line 1', value: address.addressLine1 }}
                    />
                    <DetailPairRow
                      left={{ label: 'Address line 2', value: address.addressLine2 }}
                      right={{ label: 'City', value: address.city }}
                    />
                    <DetailPairRow
                      left={{ label: 'State', value: address.state }}
                      right={{ label: 'Pincode', value: address.pincode }}
                    />
                  </View>

                  {/* Bank details */}
                  <Text
                    style={[
                      Styles.rubikMedium,
                      Styles.fontSize16,
                      Styles.lineHeight24,
                      Styles.colorCynder,
                      Styles.marginTop24,
                    ]}
                  >
                    Bank details
                  </Text>
                  <View
                    style={[
                      Styles.marginTop12,
                      Styles.paddingVertical8,
                      { borderBottomWidth: 1, borderBottomColor: '#EEEEEE' },
                    ]}
                  >
                    <DetailPairRow
                      left={{ label: 'Account number', value: bank.accountNumber }}
                      right={{ label: 'Account type', value: bank.accountType }}
                    />
                    <DetailPairRow
                      left={{ label: 'Bank name', value: bank.bankName }}
                      right={{ label: 'IFSC code', value: bank.ifscCode }}
                    />
                    <DetailPairRow
                      left={{ label: 'Joint account', value: bank.jointAccount }}
                      right={{ label: '', value: '' }}
                    />
                  </View>

                  {/* Nominee details */}
                  <Text
                    style={[
                      Styles.rubikMedium,
                      Styles.fontSize16,
                      Styles.lineHeight24,
                      Styles.colorCynder,
                      Styles.marginTop24,
                    ]}
                  >
                    Nominee details
                  </Text>
                  <View
                    style={[
                      Styles.marginTop12,
                      Styles.paddingVertical8,
                      Styles.marginBottom40,
                      { borderBottomWidth: 1, borderBottomColor: '#EEEEEE' },
                    ]}
                  >
                    <DetailPairRow
                      left={{ label: 'Nominee name', value: nominee.nomineeName }}
                      right={{ label: 'Allocation', value: nominee.allocation }}
                    />
                    <DetailPairRow
                      left={{ label: 'Relationship', value: nominee.relationship }}
                      right={{ label: 'DOB', value: nominee.dob }}
                    />
                  </View>
                </>
              )}

              {activeTab === 'orders' && (
                <View style={[Styles.marginTop16, Styles.marginBottom40]}>
                  {CLIENT_ORDERS.map((item) => (
                    <View
                      key={item.id}
                      style={[
                        Styles.backgroundColorGreyOpacity10,
                        Styles.borderWidth1,
                        Styles.borderColorWhite,
                        Styles.marginTop16,
                        Styles.padding8,
                        Styles.borderRadius16,
                      ]}
                    >
                      <View
                        style={[
                          Styles.rowCenter,
                          Styles.spaceBetween,
                          Styles.borderWidth1,
                          Styles.borderColorWhite,
                          Styles.backgroundColorGreyOpacity50,
                          Styles.marginTop8,
                          Styles.padding12,
                          Styles.borderRadius12,
                        ]}
                      >
                        <View style={[Styles.rowCenter]}>
                          <Image
                            source={item.image}
                            resizeMode="contain"
                            style={[Styles.heightWidth24, Styles.marginRight8]}
                          />
                          <View style={[Styles.width160]}>
                            <Text
                              style={[
                                Styles.fontSize12,
                                Styles.lineHeight16,
                                Styles.colorCynder,
                                Styles.rubikMedium,
                              ]}
                            >
                              {item.name}
                            </Text>
                          </View>
                        </View>
                        <View style={[Styles.rowCenter]}>
                          <View
                            style={[
                              Styles.paddingVertical4,
                              Styles.paddingHorizontal8,
                              Styles.marginRight4,
                              Styles.backgroundColorPrimaryOpacity30,
                              Styles.borderRadius16,
                            ]}
                          >
                            <Text
                              style={[
                                Styles.fontSize10,
                                Styles.lineHeight12,
                                Styles.rubikRegular,
                                Styles.colorPrimary,
                              ]}
                            >
                              {item.invest_type}
                            </Text>
                          </View>
                          <TouchableOpacity
                            activeOpacity={CONSTANTS.activeOpacity}
                            onPress={_handleOrderDetail}
                          >
                            <Icon
                              name="arrow-left"
                              size={CONSTANTS.Width16}
                              color={COLORS.PRIMARY_COLOR}
                              style={[Styles.transForm180]}
                            />
                          </TouchableOpacity>
                        </View>
                      </View>
                      <View style={[Styles.spaceBetween, Styles.row]}>
                        <OrderInfo title="Date" value={item.date} />
                        <OrderInfo title="Amount" value={item.amount} end={true} />
                      </View>
                      <View style={[Styles.spaceBetween, Styles.row]}>
                        <OrderInfo
                          title="Payment status"
                          status={true}
                          value={item.payment_status}
                        />
                        <OrderInfo
                          title="Order status"
                          status={true}
                          value={item.order_status}
                          end={true}
                        />
                      </View>
                    </View>
                  ))}
                </View>
              )}

              {activeTab === 'sip' && (
                <View style={[Styles.marginTop16, Styles.marginBottom40]}>
                  {CLIENT_SIP_FUNDS.map((item) => (
                    <TouchableOpacity
                      key={item.id}
                      activeOpacity={CONSTANTS.activeOpacity}
                      onPress={() => _handleSipFund(item.id)}
                      style={[Styles.marginTop16]}
                    >
                      <ImageBackground
                        source={Images.blur_bg}
                        style={[
                          Styles.padding8,
                          Styles.borderRadius16,
                          Styles.borderWidth1,
                          Styles.borderColorWhite,
                          Styles.overFlow,
                        ]}
                        imageStyle={[Styles.borderRadius16]}
                      >
                        {/* Top: icon + fund name, status pill */}
                        <View style={[Styles.row, Styles.alignItemsFlexStart]}>
                          <View
                            style={[
                              Styles.heightWidth40,
                              Styles.borderRadius8,
                              Styles.center,
                              { backgroundColor: '#1E3A52' },
                            ]}
                          >
                            <Image
                              source={item.image}
                              resizeMode="contain"
                              style={[Styles.heightWidth24]}
                            />
                          </View>
                          <View style={[Styles.flexOne, Styles.marginLeft12]}>
                            <Text
                              style={[
                                Styles.rubikMedium,
                                Styles.fontSize14,
                                Styles.lineHeight20,
                                Styles.colorCynder,
                              ]}
                              numberOfLines={2}
                            >
                              {item.name}
                            </Text>
                            <View
                              style={[
                                Styles.marginTop6,
                                Styles.paddingVertical4,
                                Styles.paddingHorizontal10,
                                Styles.borderRadius100,
                                { backgroundColor: '#4CAF50', alignSelf: 'flex-start' },
                              ]}
                            >
                              <Text
                                style={[
                                  Styles.rubikMedium,
                                  Styles.fontSize10,
                                  Styles.lineHeight12,
                                  { color: '#FFFFFF' },
                                ]}
                              >
                                {item.status}
                              </Text>
                            </View>
                          </View>
                        </View>
                        {/* Bottom: SIP amount | Next SIP date */}
                        <View
                          style={[
                            Styles.row,
                            Styles.spaceBetween,
                            Styles.marginTop16,
                            Styles.paddingTop12,
                            { borderTopWidth: 1, borderTopColor: '#EEEEEE' },
                          ]}
                        >
                          <View>
                            <Text
                              style={[
                                Styles.rubikRegular,
                                Styles.fontSize12,
                                Styles.lineHeight16,
                                Styles.colorIronSideGrey,
                              ]}
                            >
                              SIP amount
                            </Text>
                            <Text
                              style={[
                                Styles.rubikMedium,
                                Styles.fontSize14,
                                Styles.lineHeight20,
                                Styles.colorCynder,
                                Styles.marginTop4,
                              ]}
                            >
                              {item.sipAmount}
                            </Text>
                          </View>
                          <View style={[Styles.alignItemsFlexEnd]}>
                            <Text
                              style={[
                                Styles.rubikRegular,
                                Styles.fontSize12,
                                Styles.lineHeight16,
                                Styles.colorIronSideGrey,
                              ]}
                            >
                              Next SIP date
                            </Text>
                            <Text
                              style={[
                                Styles.rubikMedium,
                                Styles.fontSize14,
                                Styles.lineHeight20,
                                Styles.colorCynder,
                                Styles.marginTop4,
                              ]}
                            >
                              {item.nextSipDate}
                            </Text>
                          </View>
                        </View>
                      </ImageBackground>
                    </TouchableOpacity>
                  ))}
                </View>
              )}
              {activeTab === 'Risk profile' && (
                <View
                  style={[Styles.flexOne, Styles.center, Styles.marginTop40, Styles.marginBottom40]}
                >
                  <Text style={[Styles.rubikRegular, Styles.fontSize14, Styles.colorIronSideGrey]}>
                    No risk profile data available
                  </Text>
                </View>
              )}
            </View>
          </ScrollView>
        </ImageBackground>
      </View>
    </SafeAreaView>
  );
}

type DetailItem = { label: string; value: string };

function DetailPairRow({
  left,
  right,
}: {
  left: DetailItem;
  right: DetailItem;
}): React.JSX.Element {
  return (
    <View
      style={[
        Styles.row,
        Styles.spaceBetween,
        Styles.alignItemsFlexStart,
        Styles.paddingVertical12,
        { borderBottomWidth: 1, borderBottomColor: '#F5F5F5' },
      ]}
    >
      <View style={[Styles.flexOne]}>
        <Text style={[Styles.rubikRegular, Styles.fontSize12, Styles.colorIronSideGrey]}>
          {left.label}
        </Text>
        <Text
          style={[
            Styles.rubikMedium,
            Styles.fontSize14,
            Styles.lineHeight20,
            Styles.colorCynder,
            Styles.marginTop4,
          ]}
          numberOfLines={1}
        >
          {left.value}
        </Text>
      </View>
      <View style={[Styles.flexOne, Styles.alignItemsFlexEnd]}>
        <Text style={[Styles.rubikRegular, Styles.fontSize12, Styles.colorIronSideGrey]}>
          {right.label}
        </Text>
        <Text
          style={[
            Styles.rubikMedium,
            Styles.fontSize14,
            Styles.lineHeight20,
            Styles.colorCynder,
            Styles.marginTop4,
          ]}
          numberOfLines={1}
        >
          {right.value}
        </Text>
      </View>
    </View>
  );
}

export default ClientDetails;
