/* File : report-detail.tsx
 * Description : report detail
 * Author URI : https://evoqins.com
 * Integrations : @react-navigation/stack,@react-navigation/native,react-native-linear-gradient,react-native-encrypted-storage
 * Version : v1.1
 */

import React, { useEffect, useState } from 'react';
import { View, StatusBar, ImageBackground, Text, Image, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// manual import
import { Styles, COLORS, CONSTANTS } from '../../../Theme';
import { myEdges } from '../../../Helper/type-models';
import Images from '../../../Assets/Images';
import { StackNavigationProp } from '@react-navigation/stack';
import { useNavigation, useRoute } from '@react-navigation/native';
import { _formatDate, _formatToRupees } from '../../../Helper/converter';
import Icon from '../../../Assets/icon';
import { CustomDropDown } from '../../Components/Form-Elements';
import { ScrollView } from 'react-native';
import { CustomDatePicker } from '../../Components/TextInputs';

// define types
type RootStackParamList = Record<string, undefined>;

// define navigation type
type Screen0NavProp = StackNavigationProp<RootStackParamList>;

const FINANCIAL_YEARS = [
  { id: 1, name: 'Apr 2024 to Mar 2025' },
  {
    id: 2,
    name: 'Apr 2023 to Mar 2024',
  },
  {
    id: 3,
    name: 'Apr 2022 to Mar 2023',
  },
  {
    id: 4,
    name: 'Apr 2021 to Mar 2022',
  },
  {
    id: 5,
    name: 'Apr 2020 to Mar 20213',
  },
];
const ReportDetails: React.FC = () => {
  const route = useRoute();

  // navigation declarations
  const navigation = useNavigation<Screen0NavProp>();

  const [reportData, setReportData] = useState<any>(route.params.report_data);
  const [capitalFinancialId, setCapitalFinancialId] = useState<number>(null);
  const [capitalFinancialIdName, setCapitalFinancialIdName] = useState<string>('');

  const [capitalFinancialIdError, setCapitalFinancialIdError] = useState<string>('');
  const [fromDate, setFromDate] = useState<Date | null>(null);
  const [toDate, setToDate] = useState<Date | null>(null);
  const [fromDateError, setFromDateError] = useState('');
  const [toDateError, setToDateError] = useState('');
  const [maxDate, setMaxDate] = useState<Date>();

  useEffect(() => {
    setReportData(route.params.report_data);
    console.log('setMaxDate', setMaxDate);
  }, [route.params.report_data]);

  useEffect(() => {
    setFromDateError('');
  }, [fromDate]);
  useEffect(() => {
    setToDateError('');
  }, [toDate]);

  useEffect(() => {
    setCapitalFinancialIdError('');
  }, [capitalFinancialId]);

  // handing go back
  const _goBack = () => {
    navigation.popToTop();
  };

  //Function to handle the selected option
  const _handleDropDown = (data: object, type: number) => {
    if (type == 1) {
      setCapitalFinancialId(data.id);
      setCapitalFinancialIdName(data.name);
    }
  };

  //Function to handle the download button
  const _handleDownload = () => {
    navigation.popToTop();
  };

  //INLINE COMPONENT
  const FinancialInfo = (data) => {
    return (
      <View style={[Styles.rowCenter, Styles.spaceBetween, Styles.marginBottom8]}>
        <Text
          style={[
            Styles.fontSize12,
            Styles.lineHeight16,
            Styles.rubikRegular,
            Styles.colorIronSideGrey,
          ]}
        >
          {data.title}
        </Text>

        <Text
          style={[Styles.fontSize12, Styles.lineHeight20, Styles.rubikRegular, Styles.colorCynder]}
        >
          {data.value}
        </Text>
      </View>
    );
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
            <View style={[Styles.flexOne, Styles.paddingTop20, Styles.paddingHorizontal16]}>
              <View style={[Styles.justifyFlexStart, Styles.rowCenter, Styles.marginBottom12]}>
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
                    Styles.fontSize16,
                    Styles.lineHeight24,
                    Styles.rubikRegular,
                    Styles.colorCynder,
                  ]}
                >
                  {reportData.title} {reportData.id != 4 && 'Reports'}
                </Text>
              </View>

              {reportData.id == 4 ? (
                <>
                  <View style={[Styles.paddingTop16]}>
                    <CustomDatePicker
                      label="From"
                      isMandatory={true}
                      error={fromDateError}
                      value={fromDate}
                      minDate={null}
                      type={2}
                      maxDate={maxDate}
                      onConfirm={(val) => setFromDate(val)}
                    />
                  </View>

                  <View style={[Styles.paddingTop16]}>
                    <CustomDatePicker
                      label="To"
                      isMandatory={true}
                      error={toDateError}
                      value={toDate}
                      type={2}
                      minDate={fromDate}
                      maxDate={maxDate}
                      disabled={fromDate == null}
                      onConfirm={(val) => setToDate(val)}
                    />
                  </View>
                </>
              ) : (
                <>
                  <View style={[Styles.paddingTop16, Styles.paddingBottom8]}>
                    <CustomDropDown
                      label={'Select financial year'}
                      type={'financial'}
                      isMandatory={true}
                      data={FINANCIAL_YEARS}
                      placeHolder={'Choose financial year'}
                      selectedId={capitalFinancialId}
                      selectedName={capitalFinancialIdName}
                      error={capitalFinancialIdError}
                      onSelect={(data) => _handleDropDown(data, 1)}
                    />
                  </View>

                  {capitalFinancialId != null && (
                    <View>
                      <Text
                        style={[
                          Styles.fontSize12,
                          Styles.lineHeight16,
                          Styles.rubikRegular,
                          Styles.colorIronSideGrey,
                        ]}
                      >
                        *File password is your PAN number in capital letters
                      </Text>
                      {(reportData.id == 1 || reportData.id == 2) && (
                        <View
                          style={[
                            Styles.marginTop16,
                            Styles.borderWidth1,
                            Styles.borderColorWhite,
                            Styles.borderRadius16,
                            Styles.backgroundColorWhiteOpacity50,
                            Styles.paddingHorizontal8,
                            Styles.paddingVertical16,
                          ]}
                        >
                          <Text
                            style={[
                              Styles.fontSize12,
                              Styles.lineHeight16,
                              Styles.rubikRegular,
                              Styles.colorCynder,
                              Styles.textAlignCenter,
                            ]}
                          >
                            Gain/ loss summary
                          </Text>

                          <View style={[Styles.paddingTop8]}>
                            <FinancialInfo title={'Withdraws in 2024-25'} value={'₹3500'} />
                          </View>
                          <View style={[Styles.paddingTop8]}>
                            <FinancialInfo title={'Purchase against withdraws'} value={'₹2000'} />
                          </View>

                          <View
                            style={[
                              Styles.height1,
                              Styles.backgroundColorIronOpacity70,
                              Styles.marginTop8,
                              Styles.marginBottom16,
                            ]}
                          />
                          <View style={[Styles.rowCenter, Styles.spaceBetween]}>
                            <Text
                              style={[
                                Styles.fontSize12,
                                Styles.lineHeight16,
                                Styles.rubikRegular,
                                Styles.colorCynder,
                              ]}
                            >
                              Absolute gain
                            </Text>

                            <Text
                              style={[
                                Styles.fontSize12,
                                Styles.lineHeight20,
                                Styles.rubikRegular,
                                Styles.colorCynder,
                              ]}
                            >
                              ₹1500
                            </Text>
                          </View>
                        </View>
                      )}
                    </View>
                  )}
                </>
              )}
            </View>
          </ScrollView>

          {(capitalFinancialId != null || toDate != null) && (
            <View style={[Styles.padding16, Styles.rowCenter]}>
              <TouchableOpacity
                activeOpacity={CONSTANTS.activeOpacity}
                style={[
                  Styles.flexOne,
                  Styles.rowCenter,
                  Styles.justifyCenter,
                  Styles.borderWidth1,
                  Styles.borderColorDarkPrimary,
                  Styles.backgroundColorLightLavendar_OPACITY30,
                  Styles.borderRadius24,
                  Styles.paddingVertical12,
                  Styles.marginRight16,
                ]}
                onPress={() => _handleDownload()}
              >
                <Image
                  source={Images.excel_image}
                  style={[Styles.width16, Styles.height17, Styles.marginRight4]}
                />
                <Text
                  style={[
                    Styles.fontSize16,
                    Styles.lineHeight24,
                    Styles.rubikRegular,
                    Styles.colorCynder,
                  ]}
                >
                  Download
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                activeOpacity={CONSTANTS.activeOpacity}
                style={[
                  Styles.flexOne,
                  Styles.rowCenter,
                  Styles.justifyCenter,
                  Styles.borderWidth1,
                  Styles.borderColorDarkPrimary,
                  Styles.backgroundColorLightLavendar_OPACITY30,
                  Styles.borderRadius24,
                  Styles.paddingVertical12,
                ]}
                onPress={() => _handleDownload()}
              >
                <Image
                  source={Images.pdf_image}
                  style={[Styles.width16, Styles.height17, Styles.marginRight4]}
                />
                <Text
                  style={[
                    Styles.fontSize16,
                    Styles.lineHeight24,
                    Styles.rubikRegular,
                    Styles.colorCynder,
                  ]}
                >
                  Download
                </Text>
              </TouchableOpacity>
            </View>
          )}
        </ImageBackground>
      </View>
    </SafeAreaView>
  );
};

export default ReportDetails;
