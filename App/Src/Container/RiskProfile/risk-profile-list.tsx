import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ImageBackground,
  Image,
  BackHandler,
  ActivityIndicator,
  ScrollView,
  Dimensions,
} from 'react-native';
import { COLORS, Styles } from '../../../Theme';
import { scaleWidth } from '../../../Helper/responsive';
import { Statusbar } from '../../Components/StatusBar';
import { useNavigation, useRoute } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Images from '../../../Assets/Images';
import { myEdges } from '../../../Helper/type-models';
import { Service } from '../../../Service';
import Toast from 'react-native-toast-message';

const HORIZONTAL_PADDING = 16;
const BAR_GAP = 9;

const ProgressBar: React.FC<{ type: number; data: any }> = ({ type, data }) => {
  const deviceWidth = Dimensions.get('window').width;
  const horizontalPadding = 2 * scaleWidth(HORIZONTAL_PADDING);
  const availableWidth = deviceWidth - horizontalPadding;
  const gapTotal = data?.length ? (data.length - 1) * scaleWidth(BAR_GAP) : 0;
  const barWidth = data?.length ? (availableWidth - gapTotal) / data.length : scaleWidth(52);

  return (
    <View style={[Styles.row, Styles.center, Styles.paddingHorizontal16]}>
      {data.map((_: any, index: number) => (
        <View
          key={index}
          style={[
            Styles.riskProfileProgress,
            { width: barWidth, backgroundColor: type >= index ? '#000000' : '#E7E7E7' },
          ]}
        />
      ))}
    </View>
  );
};

const RiskProfileList: React.FC = () => {
  const [data, setData] = useState<any>(null);
  const [allQuestions, setAllQuestions] = useState<any[]>([]);
  const [activeIndex, setIndex] = useState(0);
  const [selectedItem, setSelectedItem] = useState({});
  const [userAnswers, setUserAnswers] = useState<any[]>([]);
  const [saveLoading, setSaveLoading] = useState(false);
  const [apiLoading, setApiLoading] = useState(true);

  const navigation = useNavigation();
  const route = useRoute();

  useEffect(() => {
    _getQuestionData();
  }, []);

  useEffect(() => {
    navigation.setOptions({
      gestureEnabled: false,
      headerLeft: () => null,
      headerBackVisible: false,
    });

    const backAction = () => {
      return true;
    };

    const backHandler = BackHandler.addEventListener('hardwareBackPress', backAction);

    return () => backHandler.remove();
  }, [navigation]);

  useEffect(() => {
    if (allQuestions?.length > 0) {
      setTimeout(() => {
        if (activeIndex < allQuestions.length) {
          setData(allQuestions[activeIndex]);
        } else if (route?.name === 'risk-profile-landing') {
          // navigation.replace('risk-profile-landing');
          console.log('A ________');
        } else {
          if (userAnswers.length === allQuestions.length) {
            _saveAnswers(userAnswers);
          }
        }
      }, 400);
    }
  }, [activeIndex, allQuestions, userAnswers]);

  const _handleRisk = (item) => {
    setSelectedItem(item);

    // Create new answer object
    const newAnswer = {
      answer_id: String(item.answer_id),
      answer: item.answer,
      question_id: String(data.question_id),
    };

    if (activeIndex != allQuestions.length) {
      // Update user answers state
      setUserAnswers((prev) => [...prev, newAnswer]);
    }

    if (activeIndex != allQuestions.length) {
      setIndex(activeIndex + 1);
    } else {
      console.log('trigger here ', userAnswers.length, allQuestions.length);
      if (userAnswers.length === allQuestions.length) {
        _saveAnswers(userAnswers);
      }
    }
  };

  async function _getQuestionData() {
    const get = true;
    const api = 'risk-profile/list-questions';
    const token = null;
    const params = null;
    try {
      const response = await Service(get, api, params, token);
      console.log(api, '===>', JSON.stringify(response), params);
      if (response.status_code == 200) {
        setAllQuestions(response?.data);
        setData(response?.data[0]);
        setApiLoading(false);
      } else {
        Toast.show({ type: 'failure', text1: response?.message ?? 'Something went wrong' });
      }
    } catch (err) {
      console.log('Something went wrong while fetching data. ', err);
    }
  }

  const _saveAnswers = async (finalAnswers: any[]) => {
    setSaveLoading(true);
    const get = false;
    const api = 'risk-profile/save-answers';
    const token = null;
    const params = {
      answers: finalAnswers,
    };
    try {
      const response = await Service(get, api, params, token);
      console.log(api, '===>', JSON.stringify(response), params);
      if (response.status_code == 200) {
        navigation.navigate('riskProfileLanding', { data: response?.data ?? {} });
      } else {
        Toast.show({ type: 'failure', text1: response?.message ?? 'Something went wrong' });
      }
      setSaveLoading(false);
    } catch (err) {
      console.log('Something went wrong while fetching data. ', err);
      setSaveLoading(false);
    }
  };

  return (
    <SafeAreaView style={Styles.flexOne} edges={myEdges}>
      <View style={Styles.flexOne}>
        <ImageBackground
          source={Images.risk_profile_bg}
          style={[Styles.fullWidth, Styles.fullHeight, Styles.spaceBetween]}
        >
          <Statusbar type={1} />
          {apiLoading ? (
            <View style={[Styles.flexOne, Styles.center]}>
              <ActivityIndicator size={'small'} color={COLORS.PRIMARY_COLOR} />
            </View>
          ) : (
            <View style={[Styles.marginTop80, Styles.flexOne]}>
              <ProgressBar type={activeIndex} data={allQuestions ?? []} />

              <View style={[Styles.marginTop32, Styles.flexOne]}>
                <View style={Styles.paddingHorizontal16}>
                  <Text
                    style={[
                      Styles.rubicMedium,
                      Styles.textAlignCenter,
                      Styles.colorCynder,
                      Styles.fontSize20,
                    ]}
                  >
                    {data?.question}
                  </Text>
                </View>

                <View
                  style={[
                    Styles.marginTop16,
                    Styles.center,
                    Styles.paddingHorizontal16,
                    Styles.marginBottom10,
                  ]}
                >
                  <Text
                    style={[
                      Styles.rubicRegualr,
                      Styles.colorIronSideGrey,
                      Styles.lineHeight22,
                      Styles.fontSize14,
                    ]}
                  >
                    {data?.desc || 'Choose the option that best describes you'}
                  </Text>
                </View>

                <ScrollView showsVerticalScrollIndicator={false} style={[Styles.flexOne]}>
                  <View
                    style={[
                      Styles.marginTop62,
                      Styles.paddingBottom100,
                      Styles.paddingHorizontal16,
                    ]}
                  >
                    {data?.answers?.map((item, index) => {
                      return (
                        <TouchableOpacity
                          activeOpacity={0.8}
                          key={index}
                          onPress={() => _handleRisk(item)}
                          style={[
                            Styles.riskProfileCheckBox,
                            { borderColor: item === selectedItem ? '#151515' : '#D9D9D9' },
                          ]}
                        >
                          <Text
                            style={[
                              Styles.rubicMedium,
                              Styles.colorCynder,
                              Styles.lineHeight22,
                              Styles.fontSize14,
                            ]}
                          >
                            {item?.answer}
                          </Text>
                          {item === selectedItem && (
                            <Image
                              source={Images.check_box}
                              style={{
                                width: 30,
                                height: 30,
                                position: 'absolute',
                                top: -15,
                                right: -10,
                                overflow: 'visible',
                              }}
                            />
                          )}
                        </TouchableOpacity>
                      );
                    })}

                    {saveLoading && (
                      <View style={[Styles.center, Styles.paddingBottom100]}>
                        <ActivityIndicator size={'large'} color={COLORS.PRIMARY_COLOR} />
                      </View>
                    )}
                  </View>
                </ScrollView>
              </View>
            </View>
          )}
        </ImageBackground>
      </View>
    </SafeAreaView>
  );
};

export default RiskProfileList;
