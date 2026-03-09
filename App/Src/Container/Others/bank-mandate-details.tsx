/* File :select-bank.tsx
 * Description :select-bank
 * Author URI : https://evoqins.com
 * Integrations : @react-navigation/stack,@react-navigation/native,react-native-linear-gradient,react-native-encrypted-storage
 * Version : v1.1
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StatusBar,
  TouchableOpacity,
  ImageBackground,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, CONSTANTS, Styles } from '../../../Theme';
import Images from '../../../Assets/Images';
import { myEdges } from '../../../Helper/type-models';
import Icon from '../../../Assets/icon';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { _formatDate, _formatToRupees } from '../../../Helper/converter';
import { PrimaryButton } from '../../Components/Buttons';
import { BankMandateModal } from '../../Components/Modals';

// define types
type RootStackParamList = Record<string, undefined>;

// Define the navigation prop type
type NavigationType = StackNavigationProp<RootStackParamList>;

const ACTIVE_MANDATES = [
  {
    id: 1,
    name: 'Mandate 1',
    date: 'Expires on 24 Jul 2028',
  },
  {
    id: 2,
    name: 'Mandate 1',
    date: 'Expires on 24 Jul 2028',
  },
  {
    id: 3,
    name: 'Mandate 1',
    date: 'Expires on 24 Jul 2028',
  },
];

const BankMandateDetails: React.FC = () => {
  // navigation declarations
  const navigation = useNavigation<NavigationType>();

  const [bankMandateStatus, setBankMandateStatus] = useState<boolean>(false);

  // handing go back
  const _goBack = () => {
    navigation.goBack();
  };

  //Function to handle the bank detail
  const _handleBankDetails = () => {
    setBankMandateStatus(true);
  };

  //Function to handle the new mandate
  const _handleAddMandate = () => {
    navigation.navigate('create-mandate');
  };
  //INLINE COMPONENT
  const OrderInfo = (data) => {
    return (
      <View style={[Styles.paddingTop12]}>
        <Text
          style={[
            Styles.fontSize12,
            Styles.lineHeight16,
            Styles.rubikRegular,
            Styles.colorIronSideGrey,
            data.end == true && Styles.alignSelfFlexEnd,
          ]}
        >
          {data.title}
        </Text>
        <Text
          style={[
            Styles.fontSize14,
            Styles.lineHeight20,
            Styles.rubikRegular,
            data.end == true && Styles.alignSelfFlexEnd,
            data.status
              ? data.value == 'Success'
                ? Styles.colorSeaGreen
                : data.value == 'In-Progress'
                ? Styles.colorOrangeLight
                : Styles.colorLavaRed
              : Styles.colorCynder,
          ]}
        >
          {data.value}
        </Text>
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
            <View style={[Styles.paddingHorizontal16, Styles.paddingTop16]}>
              <View style={[Styles.justifyFlexStart, Styles.rowCenter]}>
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
                  Account details
                </Text>
              </View>

              <View
                style={[
                  Styles.marginBottom16,
                  Styles.marginTop16,
                  Styles.borderWidth1,
                  Styles.borderRadius16,
                  Styles.borderColorWhite,
                  Styles.backgroundColorGreyOpacity10,
                  Styles.paddingVertical12,
                  Styles.paddingHorizontal8,
                ]}
              >
                <View style={[Styles.rowCenter, Styles.spaceBetween]}>
                  <View style={[Styles.rowCenter]}>
                    <Image
                      source={Images.federal_icon}
                      style={[Styles.heightWidth32, Styles.marginRight8]}
                    />

                    <Text
                      style={[
                        Styles.fontSize12,
                        Styles.lineHeight16,
                        Styles.rubikRegular,
                        Styles.colorCynder,
                      ]}
                    >
                      Federal Bank
                    </Text>

                    <Text
                      style={[
                        Styles.fontSize10,
                        Styles.lineHeight16,
                        Styles.rubikRegular,
                        { color: '#666666' },
                        Styles.marginLeft8,
                      ]}
                    >
                      XXXX 7521
                    </Text>
                  </View>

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
                      Primary
                    </Text>
                  </View>
                </View>
                <View style={[Styles.spaceBetween, Styles.row]}>
                  <OrderInfo title={'Account Holder name'} value={'Aarav Krykl'} />
                  <OrderInfo title={'Account number'} value={'XXXX XXXX XX7521'} end={true} />
                </View>
                <View style={[Styles.spaceBetween, Styles.row]}>
                  <OrderInfo title={'IFSC Code'} value={'FDRL009971'} />
                  <OrderInfo title={'Account types'} value={'Savings'} end={true} />
                </View>
              </View>

              <Text
                style={[
                  Styles.fontSize12,
                  Styles.lineHeight16,
                  Styles.colorCynder,
                  Styles.rubikRegular,
                ]}
              >
                Active Mandates
              </Text>
              <View style={[Styles.marginBottom16]}>
                {ACTIVE_MANDATES.map((item, index) => {
                  return (
                    <View
                      key={index}
                      style={[
                        Styles.borderWidth1,
                        Styles.borderColorWhite,
                        Styles.backgroundColorGreyOpacity10,
                        Styles.borderRadius16,
                        Styles.paddingHorizontal8,
                        Styles.paddingVertical12,
                        Styles.marginTop8,
                        Styles.rowCenter,
                        Styles.spaceBetween,
                      ]}
                    >
                      <View style={[Styles.rowCenter]}>
                        <Image
                          source={Images.document_img}
                          style={[Styles.heightWidth24, Styles.marginRight16]}
                        />
                        <View>
                          <Text
                            style={[
                              Styles.fontSize12,
                              Styles.lineHeight16,
                              Styles.colorCynder,
                              Styles.rubikRegular,
                            ]}
                          >
                            {item.name}
                          </Text>
                          <Text
                            style={[
                              Styles.fontSize12,
                              Styles.lineHeight16,
                              Styles.colorIronSideGrey,
                              Styles.rubikRegular,
                            ]}
                          >
                            {item.date}
                          </Text>
                        </View>
                      </View>
                      <TouchableOpacity
                        activeOpacity={CONSTANTS.activeOpacity}
                        onPress={() => _handleBankDetails()}
                      >
                        <Text
                          style={[
                            Styles.rubikMedium,
                            Styles.fontSize12,
                            Styles.lineHeight18,
                            Styles.colorPrimary,
                            Styles.dottedUnderlinePrimary,
                          ]}
                        >
                          View details
                        </Text>
                      </TouchableOpacity>
                    </View>
                  );
                })}
              </View>

              <TouchableOpacity
                activeOpacity={CONSTANTS.activeOpacity}
                onPress={() => _handleAddMandate()}
              >
                <Text
                  style={[
                    Styles.alignSelfCenter,
                    Styles.width106,
                    Styles.rubikMedium,
                    Styles.fontSize12,
                    Styles.lineHeight18,
                    Styles.colorPrimary,
                    Styles.dottedUnderlinePrimary,
                  ]}
                >
                  Add new mandate
                </Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
          <View style={[Styles.marginBottom12, Styles.padding16]}>
            <PrimaryButton
              disabled={false}
              is_both={false}
              onPress={() => navigation.navigate('select-bank')}
              label={'Add new mandate'}
            />
          </View>
        </ImageBackground>
      </View>
      {bankMandateStatus && (
        <BankMandateModal
          show={bankMandateStatus}
          type={1}
          title={'KYC verified'}
          content={'You are a KYC verified user. Please complete other steps to start investing,'}
          label={'Complete application'}
          onClose={() => setBankMandateStatus(false)}
        />
      )}
    </SafeAreaView>
  );
};
export default BankMandateDetails;
