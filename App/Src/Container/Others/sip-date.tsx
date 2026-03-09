/*
 *   File :sip-date.jsx
 *   Author URI : https://evoqins.com
 *   Description : sip-date modal
 *   Integrations : nil
 *   Version : v1.1
 */

import React, { useState } from 'react';
import { View, Text } from 'react-native';
import { COLORS, CONSTANTS, Styles } from '../../../Theme';

import { BlurView } from '@sbaiahmed1/react-native-blur';
import { TouchableOpacity } from 'react-native';
import Icon from '../../../Assets/icon';
import { myEdges } from '../../../Helper/type-models';
import { PrimaryButton } from '../../Components/Buttons';
import { WhyNotAug } from '../../Components/Modals';
import { StackNavigationProp } from '@react-navigation/stack';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';

// sip dates
const SIP_DATES = [
  '1',
  '2',
  '3',
  '4',
  '5',
  '6',
  '7',
  '8',
  '9',
  '10',
  '11',
  '12',
  '13',
  '14',
  '15',
  '16',
  '17',
  '18',
  '19',
  '20',
  '21',
  '22',
  '23',
  '24',
  '25',
  '26',
  '27',
  '28',
];

type RootStackParamList = {
  sip_date_screen: { returnData?: string };
  goal_summary_screen: { edit_sip_date?: string };
};

type Screen2NavProp = StackNavigationProp<RootStackParamList, 'goal-summary'>;

const SIPdate: React.FC = () => {
  const route = useRoute<RouteProp<RootStackParamList, 'sip-date'>>();
  const navigation = useNavigation<Screen2NavProp>();

  const { initialString } = route.params;

  const [dateSelected, setDateSelected] = useState<string>(initialString ? initialString : '');
  const [whyNotModalStatus, setWhyNotModalStatus] = useState<boolean>(false);

  // Function - on select the date
  const _handleOnPress = (item: any) => {
    setDateSelected(item);
  };

  //Function to handle the confirm
  const _onConfirm = () => {
    // navigation.navigate("goal-summary", { returnedString: dateSelected});
    if (route.params?.onGoBack) {
      route.params.onGoBack(dateSelected); // ✅ call the callback
    }
    navigation.goBack();
  };

  //Function to handle the why not modal
  const _handleWhyNotModal = () => {
    setWhyNotModalStatus(true);
  };

  return (
    <View
      style={[Styles.flexGrowOne, Styles.backgroundColorWhiteOpacity10, Styles.justifyFlexEnd]}
      edges={myEdges}
    >
      <BlurView
        style={[Styles.positionAbsolute]}
        blurType="light"
        blurAmount={1}
        reducedTransparencyFallbackColor="white"
      />
      <View style={[{ maxHeight: '65%' }, Styles.backgroundColorWhiteOpacity10]}>
        <View
          style={[
            Styles.borderWidth1,
            Styles.borderColorWhite,
            Styles.borderRadius32,
            Styles.backgroundColorPureWhite,
          ]}
        >
          <View style={[Styles.padding16]}>
            <View
              style={[
                Styles.alignSelfCenter,
                Styles.height1,
                Styles.backgroundColorPureWhite,
                Styles.Width72,
                Styles.marginBottom8,
              ]}
            />
            <Text
              style={[
                Styles.fontSize14,
                Styles.lineHeight20,
                Styles.rubikMedium,
                Styles.colorCynder,
              ]}
            >
              Choose date for SIP
            </Text>

            <View style={[Styles.row, Styles.paddingTop6, Styles.flexWrap, Styles.overFlow]}>
              {SIP_DATES.map((item) => {
                return (
                  <TouchableOpacity
                    key={item}
                    style={[
                      Styles.center,
                      Styles.borderRadius8,
                      Styles.marginRight4,
                      dateSelected == item
                        ? [Styles.heightWidth40, Styles.backgroundColorsDarkPrimary]
                        : [Styles.heightWidth40],
                    ]}
                    activeOpacity={0.7}
                    onPress={() => _handleOnPress(item)}
                  >
                    <Text
                      style={[
                        Styles.rubikRegular,
                        Styles.fontSize14,
                        Styles.lineHeight24,
                        Styles.textAlignCenter,
                        dateSelected == item ? [Styles.colorPureWhite] : [Styles.colorBlack],
                      ]}
                    >
                      {item}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            <View style={[Styles.marginTop14, Styles.alignItemsCenter]}>
              <View style={[Styles.row]}>
                <Text
                  style={[
                    Styles.fontSize12,
                    Styles.lineHeight18,
                    Styles.rubikRegular,
                    Styles.colorPrimary,
                  ]}
                >
                  Next SIP is on {dateSelected ? dateSelected : '1'} Sep 2025. Why not 1 Aug?
                </Text>
                <TouchableOpacity
                  activeOpacity={CONSTANTS.activeOpacity}
                  onPress={() => _handleWhyNotModal()}
                >
                  <Icon
                    name={'arrow'}
                    size={CONSTANTS.Width16}
                    color={COLORS.PRIMARY_COLOR}
                    style={[Styles.marginLeft4]}
                  />
                </TouchableOpacity>
              </View>
            </View>

            <View style={[Styles.marginBottom12, Styles.paddingTop16]}>
              <PrimaryButton
                disabled={false}
                is_both={false}
                onPress={() => _onConfirm()}
                label={'Confirm'}
              />
            </View>
          </View>
        </View>
      </View>
      {whyNotModalStatus && (
        <WhyNotAug show={whyNotModalStatus} onClose={() => setWhyNotModalStatus(false)} />
      )}
    </View>
  );
};

export default SIPdate;
