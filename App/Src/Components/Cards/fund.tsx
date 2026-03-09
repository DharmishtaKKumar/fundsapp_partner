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

  return (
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
        {data.ai_choice == true && (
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

        <Image source={data?.image} resizeMode={'contain'} style={[Styles.heightWidth32]} />
        <View style={[Styles.rowCenter, Styles.spaceBetween, Styles.marginTop8]}>
          <View style={[Styles.fullWidth70]}>
            <Text
              style={[
                Styles.rubicMedium,
                Styles.fontSize12,
                Styles.lineHeight16,
                Styles.colorCynder,
              ]}
            >
              {data?.name}
            </Text>
            <View style={[Styles.rowCenter]}>
              <Text
                style={[
                  Styles.rubicRegualr,
                  Styles.fontSize12,
                  Styles.lineHeight16,
                  Styles.colorIronSideGrey,
                ]}
              >
                {data?.category}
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

              <Image source={Images.risk} resizeMode={'contain'} style={[Styles.heightWidth16]} />
            </View>
          </View>

          <View>
            <View style={[Styles.rowCenter, Styles.marginBottom12]}>
              <Text
                style={[
                  Styles.rubicMedium,
                  Styles.fontSize14,
                  Styles.lineHeight20,
                  props.type == 2
                    ? Styles.colorCynder
                    : data?.returns >= 0
                    ? [Styles.colorSeaGreen]
                    : [Styles.colorRed],
                ]}
              >
                {data?.returns}%
              </Text>
              {props.increase_symbol == true && (
                <View style={[Styles.heightWidth16, Styles.paddingBottom2]}>
                  <Icon
                    name="arrow-right"
                    size={CONSTANTS.Width16}
                    color={data?.returns > 0 ? COLORS.SEA_GREEN : COLORS.RED}
                    style={[data?.returns > 0 ? [Styles.transForm270] : [Styles.transForm90]]}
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
        </View>
      </ImageBackground>
    </TouchableOpacity>
  );
}
