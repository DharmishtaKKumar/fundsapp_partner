import React from 'react';
import { View, Text, Image, ScrollView } from 'react-native';
import { Styles } from '../../../Theme';
import { Statusbar } from '../../Components/StatusBar';
import { useNavigation } from '@react-navigation/native';
import { ImageBackground } from 'react-native';
import { SwipeButtonPrimary } from '../../Components/Buttons';
import { SafeAreaView } from 'react-native-safe-area-context';
import Images from '../../../Assets/Images';
import { myEdges } from '../../../Helper/type-models';

const RiskProfile: React.FC = () => {
  const navigation = useNavigation();

  return (
    <SafeAreaView style={Styles.flexOne} edges={myEdges}>
      <View style={[Styles.flexOne]}>
        <ImageBackground
          source={Images.risk_profile_bg2}
          style={[Styles.flexOne, Styles.fullWidth]}
        >
          <Statusbar type={1} />
          <ScrollView
            style={[Styles.flexOne]}
            contentContainerStyle={[Styles.flexGrowOne]}
            showsVerticalScrollIndicator={false}
            bounces={false}
            overScrollMode={'never'}
          >
            <View style={[Styles.padding16, Styles.marginTop42]}>
              <View>
                <Image
                  source={Images.risk_profile}
                  resizeMode="contain"
                  style={Styles.riskProfileImage}
                />
              </View>

              <View style={[Styles.marginTop32]}>
                <Text style={[Styles.RubicBold, Styles.colorCynder, Styles.fontSize24]}>
                  Confidence starts with the right risk assessment
                </Text>

                <View style={[Styles.marginTop16]}>
                  <Text
                    style={[
                      Styles.rubicRegualr,
                      Styles.colorIronSideGrey,
                      Styles.lineHeight22,
                      Styles.fontSize14,
                      { color: 'rgba(102, 102, 102, 1)' },
                    ]}
                  >
                    Your risk profile is essential for fulfilling your investment plan that matches
                    your goals and comfort. Spend just 2 to 3 minutes answering these four questions
                    to get started.
                  </Text>
                </View>
              </View>
            </View>
          </ScrollView>

          <View style={[Styles.padding16]}>
            <SwipeButtonPrimary
              onSwipe={() => {
                navigation.navigate('riskProfileList');
              }}
            />
          </View>
        </ImageBackground>
      </View>
    </SafeAreaView>
  );
};

export default RiskProfile;
