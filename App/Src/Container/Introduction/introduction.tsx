import React, { useContext, useState } from 'react';
import { View, Text, ImageBackground, Image, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BlurView } from '@sbaiahmed1/react-native-blur';

// manual imports
import { CONSTANTS, Styles } from '../../../Theme';
import { scaleWidth } from '../../../Helper/responsive';
import SwiperFlatList from 'react-native-swiper-flatlist';
import { Statusbar } from '../../Components/StatusBar';
import { AuthContext } from '../../../Navigator/router';
import { PrimaryButton } from '../../Components/Buttons';
import Images from '../../../Assets/Images';

const ONBOARD_DATA = [
  {
    id: 1,
    title: 'Smarter Fund \n Choices Start Here',
    image: Images.intro1,
    desc: 'All the tools you need to invest \n with clarity and ease.',
  },
  {
    id: 2,
    title: 'Track. Invest. Grow. \n Your Wealth',
    image: Images.intro2,
    desc: 'Stay in control of your portfolio, \n every step of the way.',
  },
  {
    id: 3,
    title: 'Your Goals. Custom \n Funds. Smarter Path.',
    image: Images.intro3,
    desc: 'Personalized investing built around \n what matters to you.',
  },
  {
    id: 4,
    title: 'AI for Your \n Financial Journey',
    image: Images.intro4,
    desc: 'Our intelligent engine curates the right \n investments to match your goals.',
  },
];

const Introduction: React.FC = () => {
  const [UIIndex, setUIIndex] = useState<number>(0);

  const { signOut } = useContext<AuthContextProps>(AuthContext);

  function _skip() {
    signOut();
  }

  return (
    <SafeAreaView style={Styles.flexGrowOne} edges={[]}>
      <Statusbar type={1} />
      <ScrollView>
        <ImageBackground
          source={Images.intro_bg}
          style={[{ width: CONSTANTS.Width, height: CONSTANTS.Height }]}
        >
          <View style={{ marginTop: 80 }} />
          <View style={[Styles.center, Styles.fullWidth]}>
            <Image
              source={Images.logo_with_name}
              resizeMode="contain"
              style={[Styles.width118, Styles.height23]}
            />
          </View>

          <View
            style={[Styles.spaceBetween, Styles.flexOne, Styles.marginTop20, Styles.marginBottom12]}
          >
            <View style={[{ width: scaleWidth(360), height: scaleWidth(530) }]}>
              <SwiperFlatList
                autoplay={true}
                autoplayLoop={true}
                autoplayDelay={3}
                index={UIIndex}
                data={ONBOARD_DATA}
                scrollEnabled={true}
                overScrollMode={'never'}
                bounces={false}
                style={[Styles.flexOne]}
                onChangeIndex={({ index }) => setUIIndex(index)}
                renderItem={({ item }) => (
                  <View
                    style={[{ width: scaleWidth(360) }, Styles.flexOne, Styles.alignItemsCenter]}
                  >
                    <View style={[{ marginTop: scaleWidth(32), marginBottom: scaleWidth(80) }]}>
                      <Text
                        style={[
                          Styles.rubicMedium,
                          Styles.colorCynder,
                          { width: scaleWidth(328) },
                          Styles.textAlignCenter,
                          Styles.lineHeight36,
                          Styles.fontSize28,
                        ]}
                      >
                        {item.title}
                      </Text>
                    </View>

                    <View
                      style={[
                        Styles.width312,
                        Styles.borderRadius22,
                        Styles.height208,
                        {
                          overflow: 'hidden',
                        },
                      ]}
                    >
                      <BlurView
                        style={[
                          Styles.width312,
                          Styles.positionAbsolute,
                          Styles.height208,
                          {
                            overflow: 'hidden',
                          },
                        ]}
                        blurType="light"
                        blurAmount={5}
                      >
                        <Image
                          source={item.image}
                          style={[Styles.width312, Styles.height208]}
                          resizeMode="contain"
                        />
                      </BlurView>
                    </View>

                    <View style={[Styles.marginTop32]}>
                      <Text
                        style={[
                          Styles.rubicRegualr,
                          { width: scaleWidth(258), color: '#666666' },
                          Styles.textAlignCenter,
                          Styles.fontSize14,
                          Styles.lineHeight24,
                        ]}
                      >
                        {item.desc}
                      </Text>
                    </View>
                  </View>
                )}
              />

              <View style={[Styles.row, Styles.center]}>
                {[1, 2, 3, 4].map((item, index) => {
                  return (
                    <View
                      key={index}
                      style={[
                        {
                          width: UIIndex == index ? scaleWidth(8) : scaleWidth(4),
                          height: scaleWidth(4),
                          borderRadius: 8,
                          backgroundColor: UIIndex == index ? '#001C80' : '#D3CFE2',
                          marginRight: 3,
                        },
                      ]}
                    />
                  );
                })}
              </View>
            </View>

            <View style={[Styles.padding16]}>
              <View style={[Styles.marginTop16, Styles.marginBottom20]}>
                <PrimaryButton type={2} onPress={() => _skip()} label={'Get Started'} />
              </View>

              <View style={[Styles.center, Styles.marginBottom12]}>
                <TouchableOpacity activeOpacity={0.8} onPress={() => _skip()}>
                  <Text style={[Styles.RubicSemiBold, Styles.fontSize14, { color: '#001C80' }]}>
                    Skip
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </ImageBackground>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Introduction;
