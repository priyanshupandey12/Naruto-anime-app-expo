import { useEffect, useRef, useState } from 'react';
import { Animated, Pressable, StyleSheet, Text, View } from 'react-native';
import { useVideoPlayer, VideoView } from 'expo-video';


const CHARACTERS = [

  {
    name: 'Naruto Verse',
    quote: 'Wake up to reality! Nothing ever goes as planned in this accursed world. The longer you live, the more you realize that reality is just made of pain, suffering, and emptiness.',
    buttonLabel: 'Enter the NarutoVerse',
    buttonColor: '#1b1919',
    video: require('../../assets/NarutoVerse.mp4'),
  },

  {
    name: 'Hidden Leaf Village',
    quote: 'The village is not just a place. It is the people, the bonds, and the will of fire that burns within every shinobi who calls it home.',
    buttonLabel: 'Enter Konoha',
    buttonColor: '#2E4A1E',
    video: require('../../assets/Village.mp4'),
  },

  {
    name: 'Uchiha Clan',
    quote: 'The Uchiha are a proud clan. Their eyes see more than most, and their hearts carry burdens heavier than any.',
    buttonLabel: 'Awaken the Sharingan',
    buttonColor: '#5C0A0A',
    video: require('../../assets/clan.mp4'),
  },

  {
    name: 'Itachi Uchiha',
    quote: 'No matter what darkness or contradictions lie within the village, I am still Itachi Uchiha of the Leaf.',
    buttonLabel: 'Forgive Me',
    buttonColor: '#6B0000',
    video: require('../../assets/Itachi.mp4'),
  },

  {
    name: 'Sasuke Uchiha',
    quote: 'I have long since closed my eyes. My only goal is in the darkness.',
    buttonLabel: 'Walk the Darkness',
    buttonColor: '#4B0082',
    video: require('../../assets/Sasuke.mp4'),
  },


  {
    name: 'Minato Namikaze',
    quote: "The only thing that can fill a hole in one's heart is love. That is what I believe.",
    buttonLabel: 'Flash Forward',
    buttonColor: '#e4ca41',
    video: require('../../assets/Minato.mp4'),
  },
 
  {
    name: 'The Hero Arrives',
    quote: "I want to be someone who protects everyone I cherish. That dream is worth giving everything for.",
    buttonLabel: "Here I Come!",
    buttonColor: '#CC4400',
    video: require('../../assets/Naruto.mp4'),
  },

  {
    name: 'Kurama',
    quote: 'You are not alone. You never were. I have always been right here with you.',
    buttonLabel: 'Unleash the Nine-Tails',
    buttonColor: '#B34700',
    video: require('../../assets/Kurama.mp4'),
  },
];


function Dot({
  active,
  onPress,
  color,
}: {
  active: boolean;
  onPress: () => void;
  color: string;
}) {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const onPressIn = () =>
    Animated.spring(scaleAnim, { toValue: 0.75, useNativeDriver: true }).start();
  const onPressOut = () =>
    Animated.spring(scaleAnim, { toValue: 1, friction: 4, useNativeDriver: true }).start();

  return (
    <Pressable onPress={onPress} onPressIn={onPressIn} onPressOut={onPressOut} hitSlop={10}>
      <Animated.View
        style={[
          styles.dot,
          active ? styles.dotActive : styles.dotInactive,
          active && { borderColor: color },
          { transform: [{ scale: scaleAnim }] },
        ]}
      />
    </Pressable>
  );
}


function CharacterBackground({
  char,
  muted,
  onEnd,
}: {
  char: (typeof CHARACTERS)[0];
  muted: boolean;
  onEnd: () => void;
}) {
  const player = useVideoPlayer(char.video, (p) => {
    p.loop  = false;
    p.muted = muted;
    p.play();
  });

  useEffect(() => {
    player.muted = muted;
  }, [muted]);

  useEffect(() => {
    const sub = player.addListener('playingChange', (event) => {
      if (!event.isPlaying && player.currentTime > 0) {
        onEnd();
      }
    });
    return () => sub.remove();
  }, [player]);

  return (
    <VideoView
      player={player}
      style={StyleSheet.absoluteFill}
      contentFit="cover"
      nativeControls={false}  
    />
  );
}


export default function LandingScreen({ navigation }: any) {
  const [index, setIndex] = useState(0);
  const [muted, setMuted] = useState(true);
  const char = CHARACTERS[index];

  const fadeAnim  = useRef(new Animated.Value(1)).current;
  const slideAnim = useRef(new Animated.Value(0)).current;

  const animateSwitch = (direction: 1 | -1, nextIndex: number) => {
    Animated.parallel([
      Animated.timing(fadeAnim,  { toValue: 0, duration: 220, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: direction * -20, duration: 220, useNativeDriver: true }),
    ]).start(() => {
      setIndex(nextIndex);
      slideAnim.setValue(direction * 20);
      Animated.parallel([
        Animated.timing(fadeAnim,  { toValue: 1, duration: 280, useNativeDriver: true }),
        Animated.timing(slideAnim, { toValue: 0, duration: 280, useNativeDriver: true }),
      ]).start();
    });
  };

  const goPrev = () =>
    animateSwitch(-1, (index - 1 + CHARACTERS.length) % CHARACTERS.length);
  const goNext = () =>
    animateSwitch(1, (index + 1) % CHARACTERS.length);

  const handleVideoEnd = () =>
    animateSwitch(1, (index + 1) % CHARACTERS.length);


  const dotColor =
    char.buttonColor === '#1b1919' || char.buttonColor === '#1b1919'
      ? '#fff'
      : char.buttonColor;

  return (
    <View style={styles.container}>

      <CharacterBackground key={index} char={char} muted={muted} onEnd={handleVideoEnd} />

      <View style={styles.overlay}>


        <Pressable
          style={styles.audioBtn}
          onPress={() => setMuted(m => !m)}
          android_ripple={{ color: '#fff2', radius: 24 }}
          hitSlop={12}
        >
          <Text style={styles.audioBtnText}>{muted ? '🔇' : '🔊'}</Text>
        </Pressable>

    
        <Animated.Text
          style={[
            styles.characterName,
            { opacity: fadeAnim, transform: [{ translateY: slideAnim }] },
          ]}
        >
          {char.name}
        </Animated.Text>

   
        <Animated.Text
          style={[
            styles.quote,
            { opacity: fadeAnim, transform: [{ translateY: slideAnim }] },
          ]}
        >
          {char.quote}
        </Animated.Text>

  
        <View style={styles.navRow}>
          <Pressable onPress={goPrev} hitSlop={14} android_ripple={{ color: '#fff2', radius: 20 }}>
            <Text style={styles.arrow}>‹</Text>
          </Pressable>

          <View style={styles.dotRow}>
            {CHARACTERS.map((_, i) => (
              <Dot
                key={i}
                active={i === index}
                onPress={() => animateSwitch(i > index ? 1 : -1, i)}
                color={dotColor}
              />
            ))}
          </View>

          <Pressable onPress={goNext} hitSlop={14} android_ripple={{ color: '#fff2', radius: 20 }}>
            <Text style={styles.arrow}>›</Text>
          </Pressable>
        </View>

        <Pressable
          style={[styles.enterBtn, { backgroundColor: char.buttonColor }]}
          android_ripple={{ color: '#fff3' }}
          onPress={() => navigation.replace('Home')}
        >
          <Animated.Text
            style={[styles.enterBtnText, { opacity: fadeAnim }]}
            numberOfLines={1}
          >
            {char.buttonLabel}
          </Animated.Text>
        </Pressable>

      </View>
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingBottom: 40,
    paddingTop: 56,
    backgroundColor: 'rgba(0,0,0,0.45)',
  },
  audioBtn: {
    position: 'absolute',
    top: 52,
    right: 20,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.12)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  audioBtnText: {
    fontSize: 18,
  },
  characterName: {
    color: 'rgba(255,255,255,0.55)',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 3,
    textTransform: 'uppercase',
    marginBottom: 14,
  },
  quote: {
    color: '#fff',
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 40,
    lineHeight: 28,
    fontWeight: '500',
    fontStyle: 'italic',
  },
  navRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    marginBottom: 36,
  },
  arrow: {
    color: '#fff',
    fontSize: 32,
    fontWeight: '300',
    lineHeight: 36,
    includeFontPadding: false,
  },
  dotRow: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
  },
  dot: {
    height: 10,
    borderRadius: 5,
    borderWidth: 1.5,
  },
  dotActive: {
    width: 22,
    backgroundColor: '#fff',
    borderColor: '#fff',
  },
  dotInactive: {
    width: 10,
    backgroundColor: 'transparent',
    borderColor: 'rgba(255,255,255,0.4)',
  },
  enterBtn: {
    width: '100%',
    height: 52,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.4,
    shadowRadius: 6,
  },
  enterBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 1,
  },
});