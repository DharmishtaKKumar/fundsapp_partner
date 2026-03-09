/* File :raise-ticket-success.tsx
 * Description : raise ticket success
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
  Image,
  ImageBackground,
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

const RaiseTicketSuccess: React.FC = () => {
  // navigation declarations
  const navigation = useNavigation<NavigationType>();

  // handing go back
  const _goBack = () => {
    navigation.goBack();
  };

  //Function to handle the primary button
  const _handlePrimaryButton = () => {
    navigation.navigate('tickets');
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
            <View style={[Styles.paddingHorizontal16]}>
              <View
                style={[
                  Styles.rowCenter,
                  Styles.spaceBetween,
                  Styles.marginTop16,
                  Styles.marginBottom16,
                ]}
              >
                <TouchableOpacity
                  activeOpacity={0.8}
                  onPress={_goBack}
                  hitSlop={{ top: 10, left: 10, right: 10, bottom: 10 }}
                >
                  <Icon name={'arrow-left'} size={CONSTANTS.Width16} color={COLORS.BLACK} />
                </TouchableOpacity>
              </View>

              <Image
                source={Images.done_success}
                style={[
                  Styles.height100,
                  Styles.width100,
                  Styles.alignSelfCenter,
                  Styles.marginBottom20,
                  Styles.marginTop64,
                ]}
              />
              <Text
                style={[
                  Styles.fontSize14,
                  Styles.lineHeight20,
                  Styles.colorSeaGreen,
                  Styles.rubikRegular,
                  Styles.textAlignCenter,
                ]}
              >
                Ticket raised successfully
              </Text>
              <View style={[Styles.paddingTop8]}>
                <Text
                  style={[
                    Styles.fontSize16,
                    Styles.lineHeight24,
                    Styles.colorCynder,
                    Styles.rubikRegular,
                    Styles.textAlignCenter,
                  ]}
                >
                  Ticket ID: 957148
                </Text>

                <View
                  style={[
                    Styles.padding12,
                    Styles.marginHorizontal24,
                    Styles.marginTop6,
                    Styles.backgroundColorLavendarLightish,
                  ]}
                >
                  <Text
                    style={[
                      Styles.fontSize8,
                      Styles.lineHeight12,
                      Styles.colorPrimary,
                      Styles.rubikRegular,
                      Styles.textAlignCenter,
                    ]}
                  >
                    We will respond within 24 - 48 hours
                  </Text>
                </View>
              </View>
            </View>
          </ScrollView>

          <View style={[Styles.padding16]}>
            <PrimaryButton
              disabled={false}
              is_both={false}
              onPress={() => _handlePrimaryButton()}
              label={'Go back'}
            />
          </View>
        </ImageBackground>
      </View>
    </SafeAreaView>
  );
};
export default RaiseTicketSuccess;
