/* File :application-submitted.tsx
 * Description : application submitted
 * Author URI : https://evoqins.com
 * Integrations : @react-navigation/stack,@react-navigation/native,react-native-linear-gradient,react-native-encrypted-storage
 * Version : v1.1
 */

import React, { useContext, useState } from 'react';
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
import { RouteProp, useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { _formatDate } from '../../../Helper/converter';
import { AuthContext } from '../../../Navigator/router';

// define types
type RootStackParamList = Record<string, undefined>;

// Define the navigation prop type
type NavigationType = StackNavigationProp<RootStackParamList>;

// Define the type for navigation props
type ApplicationRouteProp = RouteProp<any, any>; // Adjust according to your navigation setup

// Define the type for component props
type ApplicationRouteProps = {
  route: ApplicationRouteProp;
};

const ApplicationSubmitted: React.FC<ApplicationRouteProps> = (props: ApplicationRouteProps) => {
  // navigation declarations
  const navigation = useNavigation<NavigationType>();
  const { signIn } = useContext(AuthContext);
  const [loginType] = useState<string>(props?.route?.params?.loginType);

  // handing go back
  const _goBack = () => {
    navigation.goBack();
  };

  //Function to handle the home page navigation
  const _handleHomePage = () => {
    // if (loginType == 'pan') {
    //   signIn(true);
    // } else {
    //   signIn();
    // }
    signIn();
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
                <View
                  style={[
                    Styles.borderWidth1,
                    Styles.borderColorAmericanSilver,
                    Styles.padding6,
                    Styles.borderRadius40,
                  ]}
                >
                  <Icon
                    name={'question-info'}
                    size={CONSTANTS.Width19}
                    color={COLORS.BLACK}
                    style={[Styles.alignItemsCenter]}
                  />
                </View>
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
                Congratulations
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
                  Your application submitted
                </Text>
                <Text
                  style={[
                    Styles.fontSize14,
                    Styles.lineHeight20,
                    Styles.colorIronSideGrey,
                    Styles.rubikRegular,
                    Styles.textAlignCenter,
                    Styles.paddingTop4,
                  ]}
                >
                  Your registration details have been submitted and are pending admin approval.
                  You’ll be notified once approved.
                </Text>
              </View>

              <TouchableOpacity
                activeOpacity={CONSTANTS.activeOpacity}
                style={[
                  Styles.paddingHorizontal24,
                  Styles.paddingVertical8,
                  Styles.borderWidth1,
                  Styles.borderColorDarkPrimary,
                  Styles.borderRadius24,
                  Styles.flexOne,
                  Styles.alignSelfCenter,
                  Styles.marginTop16,
                  loginType == 'pan'
                    ? Styles.backgroundColorsDarkPrimary
                    : Styles.backgroundColorPureWhite,
                ]}
                onPress={() => _handleHomePage()}
              >
                <Text
                  style={[
                    Styles.flexOne,
                    Styles.fontSize12,
                    Styles.lineHeight16,
                    loginType == 'pan' ? Styles.colorPureWhite : Styles.colorDarkPrimary,
                    Styles.rubikRegular,
                  ]}
                >
                  {loginType == 'pan' ? 'Start KYC' : 'Continue'}
                </Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </ImageBackground>
      </View>
    </SafeAreaView>
  );
};
export default ApplicationSubmitted;
