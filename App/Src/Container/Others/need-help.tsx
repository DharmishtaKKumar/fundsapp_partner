/* File : need-help.tsx
 * Description : need help
 * Author URI : https://evoqins.com
 * Integrations : @react-navigation/stack,@react-navigation/native,react-native-linear-gradient,react-native-encrypted-storage
 * Version : v1.1
 */

import React, { useState, useRef, useCallback } from 'react';
import {
  View,
  StatusBar,
  ScrollView,
  ImageBackground,
  Text,
  TouchableOpacity,
  Dimensions,
  FlatList,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// manual import
import { Styles, COLORS, CONSTANTS } from '../../../Theme';
import { myEdges } from '../../../Helper/type-models';
import Images from '../../../Assets/Images';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import Icon from '../../../Assets/icon';
import Accordion from 'react-native-collapsible/Accordion';
import { _formatToRupees } from '../../../Helper/converter';

const FAQs = [
  {
    id: 1,
    label: 'Do you charge for processing KYC?',
    moreInfo: [
      {
        id: 1,
        inDetail:
          'Balanced investing is ideal for those who seek a smart mix of growth and stability. It combines both equity (for higher returns) and debt (for lower risk), offering a well-diversified approach that helps smooth out market ups and downs.',
      },
    ],
  },
  {
    id: 2,
    label: 'How do I withdraw money from FundsApp investment account?',
    moreInfo: [
      {
        id: 2,
        inDetail:
          'Balanced investing is ideal for those who seek a smart mix of growth and stability. It combines both equity (for higher returns) and debt (for lower risk), offering a well-diversified approach that helps smooth out market ups and downs.',
      },
    ],
  },
  {
    id: 3,
    label: 'By what time will I get my withdrawal amount?',
    moreInfo: [
      {
        id: 1,
        inDetail:
          'Balanced investing is ideal for those who seek a smart mix of growth and stability. It combines both equity (for higher returns) and debt (for lower risk), offering a well-diversified approach that helps smooth out market ups and downs.',
      },
    ],
  },
  {
    id: 4,
    label: 'How do I change my nominee details?',
    moreInfo: [
      {
        id: 1,
        inDetail:
          'Balanced investing is ideal for those who seek a smart mix of growth and stability. It combines both equity (for higher returns) and debt (for lower risk), offering a well-diversified approach that helps smooth out market ups and downs.',
      },
    ],
  },
  {
    id: 4,
    label: 'I don t have a PAN card. Can I invest?',
    moreInfo: [
      {
        id: 1,
        inDetail:
          'Balanced investing is ideal for those who seek a smart mix of growth and stability. It combines both equity (for higher returns) and debt (for lower risk), offering a well-diversified approach that helps smooth out market ups and downs.',
      },
    ],
  },
  {
    id: 4,
    label: 'How do I change my nominee details?',
    moreInfo: [
      {
        id: 1,
        inDetail:
          'Balanced investing is ideal for those who seek a smart mix of growth and stability. It combines both equity (for higher returns) and debt (for lower risk), offering a well-diversified approach that helps smooth out market ups and downs.',
      },
    ],
  },
];

export default function NeedHelp(): React.JSX.Element {
  // navigation variable
  const navigation = useNavigation<NavigationType>();

  const scrollRef = useRef<ScrollView>(null);
  const [activeSections, setActiveSections] = useState<any>([]);

  useFocusEffect(
    useCallback(() => {
      setActiveSections([0]);
    }, []),
  );

  // handing go back
  const _goBack = () => {
    navigation.goBack();
  };

  // handle secondary button
  const _handleViewTicket = () => {
    navigation.navigate('tickets');
  };

  // Function - handle accordion scroll
  // const _handleAccordion = (type: number, index: number, is_active: boolean) => {
  //   if (is_active == false) {
  //     if (type == 1) {
  //       setActiveSections([index]);
  //     }
  //
  //     const height = Dimensions.get('window').height;
  //     const scroll_height = height * 2;
  //     // programmatically scrolling the scroll view to avoid flickering
  //     scrollRef.current.scrollTo({ y: scroll_height, animated: true });
  //   } else {
  //     if (type == 1) {
  //       setActiveSections([]);
  //     }
  //   }
  // };

  const _handleAccordion = (index: number, is_active: boolean) => {
    if (!is_active) {
      setActiveSections([index]);
      const scroll_height = Dimensions.get('window').height * 2;
      // programmatically scrolling the scroll view to avoid flickering
      scrollRef.current?.scrollTo({ y: scroll_height, animated: true });
    } else {
      setActiveSections([]);
    }
  };

  const _handleChatUs = () => {
    navigation.navigate('chat');
  };

  // render header
  const _renderHeader = (content: any, index: number, is_active: boolean, section: any) => {
    const isLastItem = index === section.length - 1;
    return (
      <View>
        <TouchableOpacity
          activeOpacity={0.8}
          style={[Styles.flexOne]}
          onPress={() => _handleAccordion(index, is_active)}
        >
          <View style={[Styles.rowSpaceCenter]}>
            <View
              style={[
                Styles.rowCenter,
                !isLastItem || (isLastItem && is_active)
                  ? Styles.marginVertical8
                  : Styles.marginTop12,
              ]}
            >
              <Text
                style={[
                  Styles.rubikRegular,
                  Styles.fontSize14,
                  Styles.lineHeight20,
                  Styles.colorBlack,
                  Styles.marginRight2,
                ]}
              >
                {content.label}
              </Text>
            </View>
            <Icon
              name="arrow"
              size={CONSTANTS.Width16}
              color={COLORS.CYNDER}
              style={is_active ? Styles.transForm180 : null}
            />
          </View>
        </TouchableOpacity>
        <View style={[Styles.height1, Styles.backgroundColorPureWhite, Styles.marginTop6]} />
      </View>
    );
  };

  // render content
  const _renderContent = (content: any, index: number, is_active: boolean, sections: any) => {
    console.log('is_active:', is_active);
    console.log('sections', sections);
    return (
      <View style={[]}>
        <FlatList
          data={content.moreInfo}
          bounces={false}
          overScrollMode={'never'}
          keyboardShouldPersistTaps="always"
          showsVerticalScrollIndicator={false}
          style={[Styles.flexGrowOne]}
          keyExtractor={(item, i) => `key-${i}`}
          renderItem={({ item }) => {
            return (
              <View key={index} style={[Styles.marginVertical8]}>
                <Text
                  style={[
                    Styles.rubikRegular,
                    Styles.fontSize12,
                    Styles.lineHeight16,
                    Styles.colorIronSideGrey,
                  ]}
                >
                  {item.inDetail}
                </Text>
              </View>
            );
          }}
        />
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
            ref={scrollRef}
            style={[Styles.flexOne]}
            keyboardShouldPersistTaps={'always'}
            bounces={false}
            showsVerticalScrollIndicator={false}
            overScrollMode={'never'}
          >
            <View style={[Styles.flexOne, Styles.paddingTop20, Styles.paddingHorizontal16]}>
              <View style={[Styles.justifyFlexStart, Styles.rowCenter, Styles.marginBottom16]}>
                <TouchableOpacity
                  activeOpacity={0.8}
                  onPress={_goBack}
                  hitSlop={{ top: 10, left: 10, right: 10, bottom: 10 }}
                  style={[Styles.marginRight8]}
                >
                  <Icon name={'arrow-left'} size={CONSTANTS.Width16} color={COLORS.BLACK} />
                </TouchableOpacity>
              </View>
              <Text
                style={[
                  Styles.fontSize16,
                  Styles.lineHeight24,
                  Styles.rubikSemibold,
                  Styles.colorCynder,
                ]}
              >
                Need{' '}
                <Text
                  style={[
                    Styles.fontSize16,
                    Styles.lineHeight24,
                    Styles.rubikSemibold,
                    Styles.colorPrimary,
                  ]}
                >
                  help
                </Text>{' '}
                with something?
              </Text>
              <Text
                style={[
                  Styles.fontSize16,
                  Styles.lineHeight24,
                  Styles.rubikRegular,
                  Styles.colorCynder,
                ]}
              >
                We are here for you.
              </Text>

              <View style={[Styles.paddingTop16]}>
                <Text
                  style={[
                    Styles.fontSize16,
                    Styles.lineHeight24,
                    Styles.rubikRegular,
                    Styles.colorCynder,
                  ]}
                >
                  FAQs
                </Text>
              </View>

              <View style={[Styles.marginBottom8]}>
                <Accordion
                  activeSections={activeSections}
                  sections={FAQs}
                  initialNumToRender={10}
                  touchableProps={{ activeOpacity: 0.8 }}
                  renderHeader={_renderHeader}
                  renderContent={_renderContent}
                />
              </View>

              <TouchableOpacity
                activeOpacity={CONSTANTS.activeOpacity}
                onPress={() => navigation.navigate('view-training-resources')}
                style={[Styles.center, Styles.marginHorizontal16, Styles.marginVertical10]}
              >
                <View
                  style={{
                    borderBottomWidth: 1,
                    borderStyle: 'dotted',
                    borderColor: COLORS.PRIMARY_COLOR,
                  }}
                >
                  <Text style={[Styles.rubicMedium, Styles.colorPrimary, Styles.fontSize12]}>
                    View previous risk profile
                  </Text>
                </View>
              </TouchableOpacity>

              <View
                style={[
                  Styles.borderWidth2,
                  Styles.borderColorWhite,
                  Styles.padding16,
                  Styles.backgroundColorWhiteOpacity30,
                  Styles.borderRadius16,
                ]}
              >
                <Text
                  style={[
                    Styles.fontSize8,
                    Styles.lineHeight12,
                    Styles.rubikRegular,
                    Styles.colorPrimary,
                  ]}
                >
                  Contact us 24x7
                </Text>

                <Text
                  style={[
                    Styles.fontSize16,
                    Styles.lineHeight24,
                    Styles.rubikSemibold,
                    Styles.colorCynder,
                  ]}
                >
                  Still need assistance?
                </Text>
                <Text
                  style={[
                    Styles.fontSize12,
                    Styles.lineHeight18,
                    Styles.rubikRegular,
                    Styles.colorCynder,
                  ]}
                >
                  Help is just a click away!
                </Text>

                <View
                  style={[
                    Styles.rowCenter,
                    Styles.marginTop12,
                    Styles.flexOne,
                    Styles.spaceBetween,
                    Styles.marginBottom8,
                  ]}
                >
                  <TouchableOpacity
                    activeOpacity={CONSTANTS.activeOpacity}
                    style={[
                      Styles.borderRadius16,
                      Styles.borderWidth2,
                      Styles.borderColorWhite,
                      Styles.padding12,
                      Styles.flexOne,
                      Styles.marginRight8,
                    ]}
                    onPress={() => _handleChatUs()}
                  >
                    <Icon
                      name={'chat-with-us'}
                      size={CONSTANTS.Width16}
                      color={COLORS.PRIMARY_COLOR}
                      style={[Styles.marginBottom6]}
                    />
                    <Text
                      style={[
                        Styles.fontSize14,
                        Styles.lineHeight18,
                        Styles.rubikRegular,
                        Styles.colorCynder,
                      ]}
                    >
                      Chat with us
                    </Text>
                    <Text
                      style={[
                        Styles.fontSize10,
                        Styles.lineHeight18,
                        Styles.rubikRegular,
                        Styles.colorIronSideGrey,
                      ]}
                    >
                      Get an instant reply
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    activeOpacity={CONSTANTS.activeOpacity}
                    style={[
                      Styles.borderRadius16,
                      Styles.borderWidth2,
                      Styles.borderColorWhite,
                      Styles.padding12,
                      Styles.flexOne,
                    ]}
                  >
                    <Icon
                      name={'email-icon'}
                      size={CONSTANTS.Width16}
                      color={COLORS.PRIMARY_COLOR}
                      style={[Styles.marginBottom6]}
                    />
                    <Text
                      style={[
                        Styles.fontSize14,
                        Styles.lineHeight18,
                        Styles.rubikRegular,
                        Styles.colorCynder,
                      ]}
                    >
                      Email us
                    </Text>
                    <Text
                      style={[
                        Styles.fontSize10,
                        Styles.lineHeight18,
                        Styles.rubikRegular,
                        Styles.colorIronSideGrey,
                      ]}
                    >
                      support@fundsapp.in
                    </Text>
                  </TouchableOpacity>
                </View>

                <Text
                  style={[
                    Styles.fontSize12,
                    Styles.lineHeight16,
                    Styles.rubikRegular,
                    Styles.colorIronSideGrey,
                  ]}
                >
                  Got questions? Our AI chatbot is ready to help anytime. You can also submit a
                  ticket we will get back to you soon!
                </Text>
              </View>

              <TouchableOpacity
                activeOpacity={CONSTANTS.activeOpacity}
                style={[Styles.marginTop12, Styles.marginBottom30]}
                onPress={() => _handleViewTicket()}
              >
                <Text
                  style={[
                    Styles.fontSize12,
                    Styles.lineHeight16,
                    Styles.rubikRegular,
                    Styles.colorPrimary,
                    Styles.textAlignCenter,
                  ]}
                >
                  View tickets
                </Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </ImageBackground>
      </View>
    </SafeAreaView>
  );
}

export default NeedHelp;
