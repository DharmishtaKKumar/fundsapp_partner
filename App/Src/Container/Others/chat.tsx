/* File : chat.tsx
 * Description : chat
 * Author URI : https://evoqins.com
 * Integrations : @react-navigation/stack,@react-navigation/native,react-native-linear-gradient,react-native-encrypted-storage
 * Version : v1.1
 */

import React, { useState, useRef } from 'react';
import {
  View,
  StatusBar,
  ScrollView,
  ImageBackground,
  Text,
  TouchableOpacity,
  FlatList,
  TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// manual import
import { Styles, COLORS, CONSTANTS } from '../../../Theme';
import { myEdges } from '../../../Helper/type-models';
import Images from '../../../Assets/Images';
import { useNavigation } from '@react-navigation/native';
import Icon from '../../../Assets/icon';
import { _formatToRupees } from '../../../Helper/converter';
import dayjs from 'dayjs'; // install: npm install dayjs
import { CustomTextInput } from '../../Components/TextInputs';
import FastImage from 'react-native-fast-image';

// types/chat.ts
export type Message = {
  id: string;
  text: string;
  senderId: string;
  createdAt: Date;
};

export type User = {
  id: string;
  name: string;
};

export default function ChatWIthUs(): React.JSX.Element {
  const inputValueRef = useRef<TextInput>(null);
  // navigation variable
  const navigation = useNavigation<NavigationType>();

  const scrollRef = useRef<ScrollView>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState<string>('');
  const [focusId, setFocusId] = useState<string>('');
  const [isTyping, setIsTyping] = useState(false);

  const userA: User = { id: '1', name: 'You' };
  const userB: User = { id: '2', name: 'Friend' };

  // handing go back
  const _goBack = () => {
    navigation.goBack();
  };

  // Function - handle blur
  const _onBlurAnimation = () => {
    setFocusId('');
  };

  // Function - focus
  const _onFocusAnimation = (val: string) => {
    setFocusId(val);
  };

  const sendMessage = (text: string, sender: User) => {
    if (!text.trim()) return;

    const newMsg: Message = {
      id: Date.now().toString(),
      text,
      sender,
      createdAt: new Date(),
    };

    setMessages((prev) => [newMsg, ...prev]);

    if (sender.id === userA.id) {
      setIsTyping(true);

      setTimeout(() => {
        const reply: Message = {
          id: Date.now().toString(),
          text: 'Got it! 😊',
          sender: userB,
          createdAt: new Date(),
        };

        setMessages((prev) => [reply, ...prev]);
        setIsTyping(false);
      }, 1500);
    }
  };

  const getChatDateLabel = () => {
    if (messages.length === 0) return '';

    const firstMsgDate = dayjs(messages[messages.length - 1].createdAt);
    const now = dayjs();

    if (firstMsgDate.isSame(now, 'day')) return 'Today';
    if (firstMsgDate.isSame(now.subtract(1, 'day'), 'day')) return 'Yesterday';
    return firstMsgDate.format('MMM D, YYYY');
  };

  const dateLabel = getChatDateLabel();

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
              <View style={[Styles.justifyFlexStart, Styles.rowCenter, Styles.marginBottom8]}>
                <TouchableOpacity
                  activeOpacity={0.8}
                  onPress={_goBack}
                  hitSlop={{ top: 10, left: 10, right: 10, bottom: 10 }}
                  style={[Styles.marginRight8]}
                >
                  <Icon name={'arrow-left'} size={CONSTANTS.Width16} color={COLORS.BLACK} />
                </TouchableOpacity>
              </View>

              <View
                style={[
                  Styles.paddingVertical8,
                  !dateLabel
                    ? Styles.backgroundColorLightBluishLavander
                    : Styles.backgroundColorPureWhite,
                  Styles.marginHorizontalMinus16,
                  Styles.paddingHorizontal16,
                  Styles.marginBottom16,
                ]}
              >
                <Text
                  style={[
                    Styles.fontSize16,
                    Styles.lineHeight24,
                    Styles.rubikMedium,
                    Styles.colorPrimary,
                  ]}
                >
                  FundsApp support!
                </Text>
              </View>

              {dateLabel ? (
                <View
                  style={[
                    Styles.paddingVertical4,
                    Styles.paddingHorizontal12,
                    Styles.borderRadius24,
                    Styles.backgroundColorPureWhite,
                    Styles.alignSelfCenter,
                    Styles.margin12,
                  ]}
                >
                  <Text
                    style={[
                      Styles.fontSize10,
                      Styles.lineHeight12,
                      Styles.rubikRegular,
                      Styles.colorCynder,
                    ]}
                  >
                    {dateLabel}
                  </Text>
                </View>
              ) : (
                <View>
                  <Text
                    style={[
                      Styles.fontSize14,
                      Styles.lineHeight20,
                      Styles.rubikSemibold,
                      Styles.colorPrimary,
                      Styles.textAlignCenter,
                      Styles.marginTop70,
                    ]}
                  >
                    Hi there! I’m here to help you right away. How can I assist you today?
                  </Text>
                  <Text
                    style={[
                      Styles.fontSize12,
                      Styles.lineHeight16,
                      Styles.rubikRegular,
                      Styles.colorCynder,
                      Styles.textAlignCenter,
                      Styles.paddingTop4,
                    ]}
                  >
                    Get instant resolution here.
                  </Text>
                </View>
              )}

              <FlatList
                data={
                  isTyping ? [{ id: 'typing-indicator', type: 'typing' }, ...messages] : messages
                }
                inverted
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => {
                  if (item.type === 'typing') {
                    return (
                      <FastImage source={Images.violet_loading} style={[Styles.heightWidth24]} />
                    );
                  }

                  const isOwnMessage = item.sender?.id === userA.id;
                  return (
                    <View>
                      <View
                        style={[
                          isOwnMessage && Styles.backgroundColorPureWhite,
                          Styles.padding12,
                          Styles.borderRadius8,
                        ]}
                      >
                        <View
                          style={[Styles.rowCenter, Styles.spaceBetween, Styles.paddingBottom4]}
                        >
                          <View style={[Styles.rowCenter]}>
                            <Icon
                              name={isOwnMessage ? 'you-profile' : 'ai-chat'}
                              size={CONSTANTS.Width16}
                              color={COLORS.PRIMARY_COLOR}
                              style={[Styles.marginRight4]}
                            />
                            <Text
                              style={[
                                Styles.fontSize12,
                                Styles.lineHeight16,
                                Styles.rubikMedium,
                                Styles.colorCynder,
                              ]}
                            >
                              {isOwnMessage ? 'You' : item?.sender?.name}
                            </Text>
                          </View>
                          <Text
                            style={[
                              Styles.fontSize10,
                              Styles.lineHeight16,
                              Styles.rubikRegular,
                              Styles.colorCynder,
                            ]}
                          >
                            {dayjs(item.createdAt).format('hh:mm A')}
                          </Text>
                        </View>

                        <Text
                          style={[
                            Styles.fontSize10,
                            Styles.lineHeight16,
                            Styles.rubikRegular,
                            Styles.colorCynder,
                          ]}
                        >
                          {item.text}
                        </Text>
                      </View>
                    </View>
                  );
                }}
              />
            </View>
          </ScrollView>
          <View
            style={[
              Styles.height1,

              Styles.backgroundColorPureWhite,
              Styles.marginHorizontalMinus16,
            ]}
          />
          {/* Input bar */}
          <View
            style={[
              Styles.rowCenter,
              Styles.spaceBetween,
              Styles.paddingHorizontal16,
              Styles.marginBottom16,
            ]}
          >
            <View style={[Styles.flexOne]}>
              <CustomTextInput
                id="input_value"
                prefix={null}
                suffix={null}
                value={inputText}
                inputRef={inputValueRef}
                error={null}
                placeHolder="Write your query here"
                editable={true}
                focusId={focusId}
                secureTextEntry={false}
                returnKeyType="next"
                maxLength={100}
                keyboardType="none"
                autoCapitalize="words"
                autoFocus={false}
                onChangeText={(val) => setInputText(val)}
                onBlur={() => _onBlurAnimation()}
                onFocus={() => _onFocusAnimation('inputText')}
                autoCompleteType="none"
                onSubmitEditing={() => inputValueRef.current?.focus()}
              />
            </View>
            <TouchableOpacity
              activeOpacity={CONSTANTS.activeOpacity}
              style={[
                Styles.marginLeft6,
                Styles.backgroundColorsDarkPrimary,
                Styles.borderRadius8,
                Styles.alignSelfFlexEnd,
                Styles.padding2,
              ]}
              onPress={() => {
                sendMessage(inputText, userA);
                setInputText('');
              }}
            >
              <Icon
                name={'arrow-left'}
                size={CONSTANTS.Width16}
                color={COLORS.PURE_WHITE}
                style={[Styles.transForm180, Styles.margin12]}
              />
            </TouchableOpacity>
          </View>
        </ImageBackground>
      </View>
    </SafeAreaView>
  );
}

export default ChatWIthUs;
