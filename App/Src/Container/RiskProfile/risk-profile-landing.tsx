import React, { useContext, useState } from 'react';
import { View, Text, Image } from 'react-native';
import { Styles } from '../../../Theme';
import { Statusbar } from '../../Components/StatusBar';
import { ImageBackground } from 'react-native';
import { AuthContext, Icon } from '../../../Navigator/router';
import { scaleWidth } from '../../../Helper/responsive';
import { SafeAreaView } from 'react-native-safe-area-context';
import { PrimaryButton } from '../../Components/Buttons';
import Images from '../../../Assets/Images';
import { myEdges } from '../../../Helper/type-models';
import { useNavigation, useRoute } from '@react-navigation/native';
import { HeaderTab } from '../../Components/Tabs';

const RiskProfileLanding: React.FC = (props) => {
  const { signIn } = useContext(AuthContext);
  const navigation = useNavigation();

  const [data] = useState<any>(props.route?.params?.data ?? null);

  const route = useRoute();

  const _startInvesting = () => {
    if (route?.name === 'risk-profile-landing') {
      navigation.navigate('risk-profile-list');
    } else {
      signIn();
    }
  };

  const _getChartImage = (score: number) => {
    switch (score) {
      case 1:
        return Images.rp_chart1;
      case 2:
        return Images.rp_chart2;
      case 3:
        return Images.rp_chart3;
      case 4:
        return Images.rp_chart4;
      case 5:
        return Images.rp_chart5;
      case 6:
        return Images.rp_chart6;
      case 7:
        return Images.rp_chart7;
      case 8:
        return Images.rp_chart8;
      case 9:
        return Images.rp_chart9;
      case 10:
        return Images.rp_chart10;
      default:
        return Images.rp_chart1;
    }
  };

  const _getScoreColor = (score: number) => {
    if (score >= 8) {
      return '#E5533D';
    } else if (score >= 4) {
      return '#F76900';
    } else {
      return '#2DBE60';
    }
  };

  return (
    <SafeAreaView style={Styles.flexOne} edges={myEdges}>
      <View style={[Styles.flexOne]}>
        <ImageBackground
          source={Images.bg}
          resizeMode="cover"
          style={[Styles.fullWidth, Styles.fullHeight, Styles.spaceBetween]}
        >
          <Statusbar type={1} />
          <Image
            source={Images.risk_profile_bg_elips}
            style={[
              Styles.height200,
              Styles.positionAbsolute,
              Styles.transForm90,
              {
                top: 0,
                width: '250%',
              },
            ]}
          />
          <View
            style={[Styles.padding16, route?.name !== 'risk-profile-landing' && Styles.marginTop42]}
          >
            {route?.name === 'risk-profile-landing' && (
              <View style={Styles.marginBottom16}>
                <HeaderTab
                  navigationEnabled={true}
                  type={1}
                  screen_name={'Manage risk'}
                  icon={false}
                />
              </View>
            )}
            <View style={[Styles.center]}>
              <ImageBackground
                source={_getChartImage(data?.risk_score?.score)}
                resizeMode="contain"
                style={[
                  Styles.riskProfileImage,
                  Styles.spaceBetween,
                  Styles.padding16,
                  Styles.borderRadius32,
                  {
                    backgroundColor: 'rgba(255, 255, 255, 0.43)',
                    borderWidth: scaleWidth(1),
                    borderColor: 'white',
                  },
                ]}
              >
                <View style={[Styles.center]}>
                  <Text style={[Styles.rubicRegualr, Styles.fontSize16, { color: '#151515' }]}>
                    Your Investment Score
                  </Text>
                </View>

                <View style={[Styles.center]}>
                  <Text
                    style={[Styles.rubicMedium, { color: '#151515', fontSize: scaleWidth(40) }]}
                  >
                    {data?.risk_score?.score ?? '-'}
                  </Text>
                  <Text style={[Styles.rubicMedium, Styles.fontSize12, { color: '#666666' }]}>
                    PRO TIP!
                  </Text>
                  <Text
                    style={[
                      Styles.rubicRegualr,
                      Styles.fontSize12,
                      Styles.textAlignCenter,
                      { color: '#666666', width: scaleWidth(150) },
                    ]}
                  >
                    Top 10% users have score more than 8
                  </Text>
                </View>
              </ImageBackground>
            </View>

            <View style={[Styles.marginTop32]}>
              <View style={[Styles.row, Styles.center]}>
                <Text
                  style={[
                    Styles.RubicBold,
                    { color: _getScoreColor(data?.risk_score?.score), marginRight: 4 },
                    Styles.fontSize24,
                  ]}
                >
                  {data?.investment_style_text ?? ''}
                </Text>

                <Icon name={'info'} size={scaleWidth(16)} color={'black'} />
              </View>

              <Text
                style={[
                  Styles.rubicRegualr,
                  Styles.textAlignCenter,
                  Styles.colorIronSideGrey,
                  Styles.lineHeight22,
                  Styles.fontSize14,
                  { color: 'rgba(21, 21, 21, 1)' },
                ]}
              >
                {data?.risk_score?.score_text ?? '-'}
              </Text>
            </View>
          </View>

          <View style={[Styles.padding16, Styles.marginBottom20]}>
            <PrimaryButton
              type={2}
              onPress={() => _startInvesting()}
              label={
                route?.name === 'risk-profile-landing' ? 'Retake risk profile' : 'Start Investing'
              }
            />
          </View>
        </ImageBackground>
      </View>
    </SafeAreaView>
  );
};

export default RiskProfileLanding;
