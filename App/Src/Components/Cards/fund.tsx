/* File : fund.tsx
 * Description : fund card component
 * Author URI : https://evoqins.com
 * Integrations : NA
 * Version : v1.1
 */

import React, { useEffect, useState } from 'react';
import { View, Text, Image, TouchableOpacity, ImageBackground } from 'react-native';

// manual import
import { Styles, CONSTANTS, COLORS } from '../../../Theme';
import { Icon } from '../../../Navigator/router';
import Images from '../../../Assets/Images';

// Define the type of data object
type FundCardProps = {
  data: any;
  onPress?: (ar: number) => void;
  type?: number;
  increase_symbol?: boolean;
};

export default function FundCard(props: FundCardProps): React.JSX.Element {
  // useState variable
  const [data, setData] = useState<any>(props.data);

  // initial set data
  useEffect(() => {
    setData(props.data);
  }, [props.data]);

  const _handlePress = () => {
    props.onPress();
  };

  // `returns` can arrive as a plain number (mock data) or as an object
  // { returns_percentage, returns_percentage_text } from the API. Normalise
  // both into a numeric value (for colour/arrow logic) and a display label.
  const returnsIsObject = data?.returns != null && typeof data?.returns === 'object';
  const returnsValue = returnsIsObject ? data?.returns?.returns_percentage : data?.returns;
  const returnsLabel = `${Number(returnsValue ?? 0).toFixed(2)}%`;

  // `image` is a remote URL string from the API, but a bundled asset (number)
  // in the mock data. RN's <Image> needs { uri } for the former and the raw
  // value for the latter, so normalise it here.
  const imageSource = typeof data?.image === 'string' ? { uri: data?.image } : data?.image;

  return (
    <View>
      {props?.type == 3 ? (
        <View style={[Styles.borderRadius16, Styles.borderColorWhite, Styles.borderWidth2]}>
          <ImageBackground
            source={Images.blur_bg}
            style={[Styles.padding16]}
            imageStyle={[Styles.borderRadius16, Styles.borderColorWhite, Styles.borderWidth2]}
          >
            <View style={[Styles.rowSpaceCenter, Styles.flexOne, Styles.marginBottom8]}>
              <View style={[Styles.rowCenter, Styles.flexOne]}>
                <Image
                  source={{ uri: data?.image }}
                  resizeMode={'contain'}
                  style={[Styles.heightWidth32, Styles.marginRight6]}
                />
                <Text
                  style={[
                    Styles.rubicMedium,
                    Styles.fontSize12,
                    Styles.lineHeight16,
                    Styles.colorCynder,
                    Styles.flexOne,
                  ]}
                >
                  {data?.scheme_name ? data?.scheme_name : data?.name}
                </Text>
              </View>
              <TouchableOpacity style={[Styles.height16]} onPress={() => _handlePress()}>
                <Text
                  style={[
                    Styles.flexOne,
                    Styles.rubicRegualr,
                    Styles.fontSize12,
                    Styles.lineHeight16,
                    Styles.colorPrimary,
                    Styles.flexOne,
                    Styles.borderBottomWidth1,
                    Styles.borderBottomColorPrimary,
                    Styles.borderDash,
                    Styles.alignSelfFlexStart,
                  ]}
                >
                  View detail
                </Text>
              </TouchableOpacity>
            </View>
            <View style={[Styles.rowSpaceCenter]}>
              <View style={[Styles.alignItemsFlexStart]}>
                <Text
                  style={[
                    Styles.rubicRegualr,
                    Styles.fontSize12,
                    Styles.lineHeight20,
                    Styles.colorIronSideGrey,
                    Styles.flexOne,
                  ]}
                >
                  {data?.return_year} CAGR
                </Text>
                {props.type == 1 ? (
                  <>
                    <Text
                      style={[
                        Styles.rubicMedium,
                        Styles.fontSize12,
                        Styles.lineHeight20,
                        returnsValue > 0
                          ? Styles.colorSeaGreen
                          : returnsValue < 0
                          ? Styles.colorLavaRed
                          : Styles.colorBlack,
                        Styles.flexOne,
                      ]}
                    >
                      {returnsLabel}
                    </Text>
                  </>
                ) : (
                  <Text
                    style={[
                      Styles.rubicMedium,
                      Styles.fontSize12,
                      Styles.lineHeight20,
                      data?.return_percentage > 0
                        ? Styles.colorSeaGreen
                        : data?.return_percentage < 0
                        ? Styles.colorLavaRed
                        : Styles.colorBlack,
                      Styles.flexOne,
                    ]}
                  >
                    {data?.return_percentage}%
                  </Text>
                )}
              </View>
              <View style={[Styles.alignItemsFlexStart]}>
                <Text
                  style={[
                    Styles.rubicRegualr,
                    Styles.fontSize12,
                    Styles.lineHeight20,
                    Styles.colorIronSideGrey,
                    Styles.flexOne,
                  ]}
                >
                  Achieve in
                </Text>
                <Text
                  style={[
                    Styles.rubicMedium,
                    Styles.fontSize12,
                    Styles.lineHeight20,
                    Styles.colorBlack,
                    Styles.flexOne,
                  ]}
                >
                  {props.type == 1 ? data?.years : data?.best_for} {props.type == 1 && 'Year'}
                </Text>
              </View>
              <View style={[Styles.alignItemsFlexStart]}>
                <Text
                  style={[
                    Styles.rubicRegualr,
                    Styles.fontSize12,
                    Styles.lineHeight20,
                    Styles.colorIronSideGrey,
                    Styles.flexOne,
                  ]}
                >
                  Risk
                </Text>
                <Text
                  style={[
                    Styles.rubicMedium,
                    Styles.fontSize12,
                    Styles.lineHeight20,
                    Styles.colorBlack,
                    Styles.flexOne,
                  ]}
                >
                  {data?.risk}
                </Text>
              </View>
            </View>
          </ImageBackground>
        </View>
      ) : (
        <TouchableOpacity
          activeOpacity={CONSTANTS.activeOpacity}
          style={[Styles.borderRadius16, Styles.borderColorWhite, Styles.borderWidth2]}
          onPress={() => _handlePress()}
        >
          <ImageBackground
            source={Images.blur_bg}
            style={[Styles.padding12]}
            imageStyle={[Styles.borderRadius16, Styles.borderColorWhite, Styles.borderWidth2]}
          >
            {data?.ai_choice == true && props?.type == 1 && (
              <View
                style={[
                  Styles.marginTopMinus11,
                  Styles.alignSelfFlexEnd,
                  Styles.marginRightMinus12,
                  Styles.borderTopRightRadius16,
                  Styles.borderBottomLeftRadius16,
                  Styles.rowCenter,
                  Styles.padding4,
                  Styles.backgroundColorLightLavendar,
                ]}
              >
                <Image
                  source={Images.ai_center}
                  style={[Styles.height12, Styles.width12, Styles.marginRight4]}
                />

                <Text
                  style={[
                    Styles.rubikRegular,
                    Styles.fontSize10,
                    Styles.lineHeight16,
                    Styles.colorPrimary,
                    Styles.paddingRight6,
                    Styles.alignSelfFlexEnd,
                  ]}
                >
                  AI Choice
                </Text>
              </View>
            )}

            <Image source={imageSource} resizeMode={'contain'} style={[Styles.heightWidth32]} />
            <View style={[Styles.rowCenter, Styles.spaceBetween, Styles.marginTop8]}>
              <View style={[props?.type == 1 && Styles.fullWidth70]}>
                <Text
                  style={[
                    Styles.rubicMedium,
                    Styles.fontSize12,
                    Styles.lineHeight16,
                    Styles.colorCynder,
                    Styles.flexOne,
                  ]}
                >
                  {data?.scheme_name ? data?.scheme_name : data?.name}
                </Text>
                {props?.type == 1 ? (
                  <View style={[Styles.rowCenter]}>
                    <Text
                      style={[
                        Styles.rubicRegualr,
                        Styles.fontSize12,
                        Styles.lineHeight16,
                        Styles.colorIronSideGrey,
                      ]}
                    >
                      {data?.scheme_category ? data?.scheme_category : data?.category}
                    </Text>

                    <View
                      style={[
                        Styles.heightWidth6,
                        Styles.borderRadius20,
                        Styles.backgroundColorGainsboro,
                        Styles.marginLeft5,
                        Styles.marginRight5,
                      ]}
                    />

                    <Text
                      style={[
                        Styles.rubicRegualr,
                        Styles.fontSize12,
                        Styles.lineHeight16,
                        Styles.colorIronSideGrey,
                      ]}
                    >
                      {data?.cap}
                    </Text>

                    <View
                      style={[
                        Styles.heightWidth6,
                        Styles.borderRadius20,
                        Styles.backgroundColorGainsboro,
                        Styles.marginLeft5,
                        Styles.marginRight5,
                      ]}
                    />

                    <View style={[Styles.rowCenter]}>
                      <Text
                        style={[
                          Styles.rubicRegualr,
                          Styles.fontSize12,
                          Styles.lineHeight16,
                          Styles.colorIronSideGrey,
                        ]}
                      >
                        {data?.rating}
                      </Text>

                      <Icon
                        name="star"
                        size={CONSTANTS.Width10}
                        color={COLORS.PRIMARY_COLOR}
                        style={[Styles.marginLeft1]}
                      />
                    </View>

                    <View
                      style={[
                        Styles.heightWidth6,
                        Styles.borderRadius20,
                        Styles.backgroundColorGainsboro,
                        Styles.marginLeft5,
                        Styles.marginRight5,
                      ]}
                    />

                    <Image
                      source={Images.risk}
                      resizeMode={'contain'}
                      style={[Styles.heightWidth16]}
                    />
                  </View>
                ) : (
                  <View style={[Styles.marginTop8]}>
                    <Text
                      style={[
                        Styles.rubicRegualr,
                        Styles.fontSize10,
                        Styles.lineHeight12,
                        Styles.colorIronSideGrey,
                      ]}
                    >
                      Launch date{'  '}
                      <Text
                        style={[Styles.colorChineseBlack, Styles.fontSize12, Styles.lineHeight14]}
                      >
                        {data?.launch_date}
                      </Text>
                      {'  '}
                      Closing date{' '}
                      <Text
                        style={[Styles.colorChineseBlack, Styles.fontSize12, Styles.lineHeight14]}
                      >
                        {data?.closing_date}
                      </Text>
                    </Text>
                  </View>
                )}
              </View>

              {props?.type == 1 && (
                <View>
                  <View style={[Styles.rowCenter, Styles.marginBottom12]}>
                    <Text
                      style={[
                        Styles.rubicMedium,
                        Styles.fontSize14,
                        Styles.lineHeight20,
                        returnsValue >= 0 ? [Styles.colorSeaGreen] : [Styles.colorRed],
                      ]}
                    >
                      {returnsLabel}
                    </Text>
                    {data?.ai_choice == true && (
                      <View style={[Styles.heightWidth16, Styles.paddingBottom2]}>
                        <Icon
                          name="arrow-right"
                          size={CONSTANTS.Width16}
                          color={returnsValue > 0 ? COLORS.SEA_GREEN : COLORS.RED}
                          style={[returnsValue > 0 ? [Styles.transForm270] : [Styles.transForm90]]}
                        />
                      </View>
                    )}
                  </View>

                  <Text
                    style={[
                      Styles.rubicRegualr,
                      Styles.fontSize12,
                      Styles.lineHeight16,
                      Styles.colorIronSideGrey,
                    ]}
                  >
                    {data?.returns_tenure} returns
                  </Text>
                </View>
              )}
            </View>
          </ImageBackground>
        </TouchableOpacity>
      )}
    </View>
  );
}
