/* File :select-bank.tsx
 * Description :select-bank
 * Author URI : https://evoqins.com
 * Integrations : @react-navigation/stack,@react-navigation/native,react-native-linear-gradient,react-native-encrypted-storage
 * Version : v1.1
 */

import React, { useEffect, useState } from 'react';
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
import { useNavigation, useRoute } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { _formatDate } from '../../../Helper/converter';
import { SearchInput } from '../../Components/TextInputs';
import { Service } from '../../../Service';
import Toast from 'react-native-toast-message';
import EncryptedStorage from 'react-native-encrypted-storage';

// define types
type RootStackParamList = Record<string, object | undefined>;

// Define the navigation prop type
type NavigationType = StackNavigationProp<RootStackParamList>;

const SelectBank: React.FC = () => {
  const route = useRoute<RouteType>();

  // navigation declarations
  const navigation = useNavigation<NavigationType>();

  const [searchText, setSearchText] = useState<string>('');
  const [isBankMandate, setIsBankMandate] = useState<boolean>(route?.params?.bank_mandate);
  const [banks, setBanks] = useState<any[]>([]);
  const [activeBanks, setActiveBanks] = useState<any[]>([]);

  console.log('setIsBankMandate:', setIsBankMandate);

  // ===== NEW: load banks from kyc/bank/list; re-fetch with the search text as `query` =====
  useEffect(() => {
    const id = setTimeout(() => {
      _getBankList(searchText.trim() || null);
    }, 400); // debounce the search input
    return () => clearTimeout(id);
  }, [searchText]);

  async function _getBankList(query: string | null) {
    const accessToken = await EncryptedStorage.getItem('@ACCESS_TOKEN');
    const get = false;
    const api = 'kyc/bank/list';
    const token = accessToken; // Authorization: Bearer {access_token}
    const params = {
      query: query,
    };
    try {
      const response = await Service(get, api, params, token);
      console.log(api, '===>', JSON.stringify(response), params);
      if (response.status_code == 200) {
        const data = response?.data;
        const bankList = data?.banks ?? (Array.isArray(data) ? data : []);
        setBanks(bankList);
        setActiveBanks(bankList); // TODO: use real active mandates field later
      } else {
        Toast.show({ type: 'failure', text1: response?.message ?? 'Something went wrong' });
      }
    } catch (err) {
      console.log('Something went wrong while fetching data. ', err);
    }
  }

  // handing go back
  const _goBack = () => {
    navigation.goBack();
  };

  // Function to handle the search text from SearchInput
  const _handleSearch = (value: string) => {
    setSearchText(value);
  };

  //Function to handle the bank
  const _handleSelectBank = (bank: any) => {
    navigation.navigate('bank-details', {
      bank_detail: bank,
      is_bank_mandate: isBankMandate,
    });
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
                  Select bank
                </Text>
              </View>

              <View style={[Styles.marginBottom16, Styles.marginTop16]}>
                <SearchInput
                  type={3}
                  placeholder={'Search Bank'}
                  placeholderTextColor={'#B5B5B7'}
                  editable={true}
                  autoFocus={false}
                  onPressItem={_handleSearch}
                />
              </View>

              <Text
                style={[
                  Styles.fontSize12,
                  Styles.lineHeight16,
                  Styles.rubikRegular,
                  Styles.colorCynder,
                ]}
              >
                Active Mandates
              </Text>

              <View style={[Styles.row, Styles.flexWrap, Styles.marginBottom16]}>
                {activeBanks.map((item: any, index: number) => {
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
                        Styles.width160,
                        index % 2 === 0 && Styles.marginRight8,
                      ]}
                      onPress={() => _handleSelectBank(item)}
                    >
                      {item?.logo || item?.icon ? (
                        <Image
                          source={item?.logo ? { uri: item.logo } : item.icon}
                          style={[Styles.heightWidth32, Styles.marginRight8]}
                        />
                      ) : (
                        <Icon
                          name={'mf-loan'}
                          size={CONSTANTS.Width16}
                          style={[
                            Styles.padding8,
                            Styles.borderRadius8,
                            Styles.backgroundColorWhiteOpacity30,
                            Styles.marginRight8,
                          ]}
                        />
                      )}

                      <Text
                        style={[
                          Styles.fontSize12,
                          Styles.lineHeight16,
                          Styles.rubikRegular,
                          Styles.colorCynder,
                          Styles.flexOne,
                        ]}
                      >
                        {item.name}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>

              <Text
                style={[
                  Styles.fontSize12,
                  Styles.lineHeight16,
                  Styles.rubikRegular,
                  Styles.colorCynder,
                ]}
              >
                All Banks
              </Text>

              <View style={[]}>
                {banks.map((item, index) => {
                  return (
                    <TouchableOpacity
                      activeOpacity={CONSTANTS.activeOpacity}
                      key={index}
                      onPress={() => _handleSelectBank(item)}
                      style={[
                        Styles.rowCenter,
                        Styles.borderWidth1,
                        Styles.borderColorWhite,
                        Styles.borderRadius16,
                        Styles.backgroundColorGreyOpacity10,
                        Styles.marginTop8,
                        Styles.paddingHorizontal16,
                        Styles.paddingVertical12,
                      ]}
                    >
                      <Icon
                        name={'mf-loan'}
                        size={CONSTANTS.Width16}
                        style={[
                          Styles.padding8,
                          Styles.borderRadius8,
                          Styles.backgroundColorWhiteOpacity30,
                          Styles.marginRight8,
                        ]}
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
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>
          </ScrollView>
        </ImageBackground>
      </View>
    </SafeAreaView>
  );
};
export default SelectBank;
