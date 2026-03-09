/* File :digi-locker.tsx
 * Description :digi-locker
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
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { PrimaryButton } from '../../Components/Buttons';
import { _formatDate } from '../../../Helper/converter';

// define types
type RootStackParamList = Record<string, undefined>;

// Define the type for component props
type DigiLockerProps = {
  isKycComplaint?: boolean;
};
// Define the navigation prop type
type NavigationType = StackNavigationProp<RootStackParamList>;

const DigiLocker: React.FC = (props: DigiLockerProps) => {
  // navigation declarations
  const navigation = useNavigation<NavigationType>();

  const [apiLoading, setApiLoading] = useState<boolean>(false);
  const [isKyc, setIsKyc] = useState<string>(props?.route?.params.is_kycComplaint);

  useEffect(() => {
    setIsKyc(props.route.params.is_kycComplaint);
  }, [props.route.params.is_kycComplaint]);
  // handing go back
  const _goBack = () => {
    navigation.goBack();
  };

  // Function to handle the primary button
  async function _handlePrimaryButton() {
    setApiLoading(true);
    setTimeout(() => {
      setApiLoading(false);
      navigation.navigate('add-address', {
        is_kycComplaint: isKyc,
      });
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
            <View style={[Styles.paddingHorizontal16, Styles.paddingTop16]}>
              <View style={[Styles.justifyFlexStart, Styles.rowCenter, Styles.paddingBottom16]}>
                <TouchableOpacity
                  activeOpacity={0.8}
                  onPress={_goBack}
                  hitSlop={{ top: 10, left: 10, right: 10, bottom: 10 }}
                  style={[Styles.marginRight8]}
                >
                  <Icon name={'arrow-left'} size={CONSTANTS.Width16} color={COLORS.BLACK} />
                </TouchableOpacity>
              </View>

              <Text
                style={[
                  Styles.fontSize16,
                  Styles.lineHeight24,
                  Styles.rubikRegular,
                  Styles.colorCynder,
                ]}
              >
                Fetch your address using Digilocker
              </Text>
              <View style={[Styles.paddingTop4, Styles.paddingBottom32]}>
                <Text
                  style={[
                    Styles.fontSize14,
                    Styles.lineHeight20,
                    Styles.rubikRegular,
                    Styles.colorIronSideGrey,
                  ]}
                >
                  Keep your Aadhaar number handy to fetch address details via DigiLocker.
                </Text>
              </View>

              <Image
                source={Images.digi_locker}
                style={[Styles.width328, Styles.height307]}
                resizeMode="cover"
              />
            </View>
          </ScrollView>

          <View style={[Styles.marginTop16, Styles.paddingHorizontal16, Styles.marginBottom16]}>
            <PrimaryButton
              loading={apiLoading}
              type={2}
              disabled={false}
              onPress={() => _handlePrimaryButton()}
              label={'Fetch address'}
            />
          </View>
        </ImageBackground>
      </View>
    </SafeAreaView>
  );
};
export default DigiLocker;
