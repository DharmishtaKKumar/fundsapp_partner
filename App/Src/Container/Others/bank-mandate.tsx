/* File :select-bank.tsx
 * Description :select-bank
 * Author URI : https://evoqins.com
 * Integrations : @react-navigation/stack,@react-navigation/native,react-native-linear-gradient,react-native-encrypted-storage
 * Version : v1.1
 */

import React from 'react';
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
import { _formatDate } from '../../../Helper/converter';
import { PrimaryButton } from '../../Components/Buttons';

// define types
type RootStackParamList = Record<string, undefined>;

// Define the navigation prop type
type NavigationType = StackNavigationProp<RootStackParamList>;

const ACTIVE_BANKS = [
  {
    id: 1,
    name: 'Federal Bank',
    icon: Images.federal_icon,
    account_no: 'XXXX7564',
    primary: true,
  },
  {
    id: 2,
    name: 'State Bank of india',
    icon: Images.sbi_icon,
    account_no: 'XXXX73464',
    primary: false,
  },
  {
    id: 3,
    name: 'IDBI Bank',
    icon: Images.idbi,
    account_no: 'XXXX76564',
    primary: false,
  },
  {
    id: 4,
    name: 'ICICI Bank Limited',
    icon: Images.icici,
    account_no: 'XXXX2364',
    primary: false,
  },
  {
    id: 5,
    name: 'Axis Bank',
    icon: Images.axis_icon,
    account_no: 'XXXX98764',
    primary: false,
  },
  {
    id: 6,
    name: 'HSBC Bank',
    icon: Images.hsbc_icon,
    account_no: 'XXXX74364',
    primary: false,
  },
];

const BankMandate: React.FC = () => {
  // navigation declarations
  const navigation = useNavigation<NavigationType>();

  // handing go back
  const _goBack = () => {
    navigation.goBack();
  };

  //Function to handle the bank
  const _handleSelectBank = (id: number) => {
    const selected_bank = ACTIVE_BANKS.filter((item) => item.id == id);
    console.log('selected_bank', selected_bank[0]);
    navigation.navigate('bank-mandate-details');
    // navigation.navigate('bank-mandate-details', {
    //   bank_detail: selected_bank[0],
    // });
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
                  Bank & Mandate
                </Text>
              </View>

              <View style={[Styles.marginBottom16, Styles.marginTop16]}>
                {ACTIVE_BANKS.map((item, index) => {
                  return (
                    <TouchableOpacity
                      activeOpacity={CONSTANTS.activeOpacity}
                      key={index}
                      style={[
                        Styles.borderWidth1,
                        Styles.borderRadius16,
                        Styles.borderColorWhite,
                        Styles.backgroundColorGreyOpacity10,
                        Styles.marginTop8,
                        Styles.paddingVertical12,
                        Styles.paddingHorizontal8,
                        Styles.rowCenter,
                        Styles.spaceBetween,
                        { borderWidth: 1, borderColor: 'white' },
                      ]}
                      onPress={() => _handleSelectBank(item.id)}
                    >
                      <View style={[Styles.row, Styles.alignItemsCenter]}>
                        <Image
                          source={item.icon}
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
                          {item.name}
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
                          {item.account_no}
                        </Text>
                      </View>

                      <View style={[Styles.rowCenter]}>
                        {item.primary == true && (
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
                        )}

                        <Icon name={'arrow-right'} size={CONSTANTS.Width16} color={'#1877F2'} />
                      </View>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>
          </ScrollView>
          <View style={[Styles.marginBottom12, Styles.padding16]}>
            <PrimaryButton
              disabled={false}
              is_both={false}
              onPress={() =>
                navigation.navigate('select-bank', {
                  bank_mandate: true,
                })
              }
              label={'Add new bank account'}
            />
          </View>
        </ImageBackground>
      </View>
    </SafeAreaView>
  );
};
export default BankMandate;
