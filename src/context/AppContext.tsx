import React, { createContext, useContext, useState, useEffect } from "react";
import { auth, db } from "@/lib/firebase";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  deleteUser,
  onAuthStateChanged,
  type User as FirebaseUser,
} from "firebase/auth";
import {
  doc,
  getDoc,
  setDoc,
  updateDoc,
  collection,
  addDoc,
  onSnapshot,
  query,
  where,
  orderBy,
  serverTimestamp,
  getDocs,
  deleteDoc,
} from "firebase/firestore";
import avatarRara from "@/assets/avatar-rara.png";
import type { ChatItem, NavTabId } from "@/data/mockInbox";

export interface Message {
  id: string;
  senderId: string;
  text: string;
  time: string;
  status: "sent" | "delivered" | "read";
}

export interface FriendRequest {
  id: string;
  senderId: string;
  receiverId: string;
  name: string;
  username: string;
  avatar: string;
  message: string;
  status: "pending" | "accepted" | "rejected";
}

export interface UserProfile {
  id: string;
  name: string;
  username: string;
  avatar: string;
  bio: string;
  online: boolean;
  followers: number;
  following: number;
  friendsCount: number;
  posts: string[];
}

export interface Story {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  mediaUrl: string;
  caption: string;
  createdAt: string;
  expiresAt: string;
}

export interface AppNotification {
  id: string;
  userId: string;
  title: string;
  body: string;
  createdAt: string;
  read: boolean;
}

interface AppContextType {
  activeTab: NavTabId;
  setActiveTab: (tab: NavTabId) => void;
  selectedChatId: string | null;
  setSelectedChatId: (id: string | null) => void;
  viewedUserId: string | null;
  setViewedUserId: (id: string | null) => void;
  chats: ChatItem[];
  groups: ChatItem[];
  messagesMap: Record<string, Message[]>;
  sendMessage: (chatId: string, text: string) => Promise<void>;
  startChatWithUser: (user: UserProfile) => Promise<void>;
  createGroup: (name: string, avatar: string, memberIds: string[]) => Promise<void>;
  updateGroup: (chatId: string, name: string, avatar: string) => Promise<void>;
  deleteGroup: (chatId: string) => Promise<void>;
  leaveGroup: (chatId: string) => Promise<void>;
  friendRequests: FriendRequest[];
  sendRequest: (targetUser: UserProfile) => Promise<void>;
  acceptRequest: (reqId: string, senderId: string) => Promise<void>;
  rejectRequest: (reqId: string) => Promise<void>;
  suggestedUsers: UserProfile[];
  friendsList: UserProfile[];
  stories: Story[];
  createStory: (mediaUrl: string, caption: string) => Promise<void>;
  deleteStory: (storyId: string) => Promise<void>;
  blockedUserIds: string[];
  blockUser: (id: string) => void;
  unblockUser: (id: string) => void;
  currentUser: UserProfile;
  updateCurrentUser: (updates: Partial<UserProfile>) => Promise<void>;
  isLoggedIn: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  register: (
    email: string,
    password: string,
    name: string,
    username: string,
  ) => Promise<{ success: boolean; error?: string }>;
  logout: () => Promise<void>;
  deleteAccount: () => Promise<void>;
  authLoading: boolean;
  authError: string | null;
  showSplash: boolean;
  setShowSplash: (show: boolean) => void;
  notifications: AppNotification[];
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [showSplash, setShowSplash] = useState(true);
  const [authLoading, setAuthLoading] = useState(true);
  const [authError, setAuthError] = useState<string | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const [activeTab, setActiveTab] = useState<NavTabId>("beranda");
  const [selectedChatId, setSelectedChatId] = useState<string | null>(null);
  const [viewedUserId, setViewedUserId] = useState<string | null>(null);

  const [chats, setChats] = useState<ChatItem[]>([]);
  const [groups, setGroups] = useState<ChatItem[]>([]);
  const [messagesMap, setMessagesMap] = useState<Record<string, Message[]>>({});
  const [friendRequests, setFriendRequests] = useState<FriendRequest[]>([]);
  const [suggestedUsers, setSuggestedUsers] = useState<UserProfile[]>([]);
  const [friendsList, setFriendsList] = useState<UserProfile[]>([]);
  const [stories, setStories] = useState<Story[]>([]);
  const [notifications, setNotifications] = useState<AppNotification[]>([]);
  const [blockedUserIds, setBlockedUserIds] = useState<string[]>([]);

  const [currentUser, setCurrentUser] = useState<UserProfile>({
    id: "me",
    name: "DARKVALE User",
    username: "@darkvale_user",
    avatar: avatarRara,
    bio: "Chat • Connect • Make Friends 💜",
    online: false,
    followers: 0,
    following: 0,
    friendsCount: 0,
    posts: [],
  });

  // Firebase Auth State Listener
  useEffect(() => {
    let isMounted = true;

    const unsubscribe = onAuthStateChanged(auth, async (user: FirebaseUser | null) => {
      if (!isMounted) return;

      if (user) {
        await fetchOrCreateUserProfile(user);
        setIsLoggedIn(true);
      } else {
        setIsLoggedIn(false);
      }
      setAuthLoading(false);
      setTimeout(() => setShowSplash(false), 1200);
    });

    return () => {
      isMounted = false;
      unsubscribe();
    };
  }, []);

  async function fetchOrCreateUserProfile(user: FirebaseUser) {
    try {
      const userRef = doc(db, "users", user.uid);
      const userSnap = await getDoc(userRef);

      if (userSnap.exists()) {
        const data = userSnap.data();
        const profile: UserProfile = {
          id: user.uid,
          name: data.displayName || user.displayName || user.email?.split("@")[0] || "User",
          username: data.username || `@${user.email?.split("@")[0] || "user"}`,
          avatar: data.photoURL || user.photoURL || avatarRara,
          bio: data.bio || "Chat • Connect • Make Friends 💜",
          online: true,
          followers: 0,
          following: 0,
          friendsCount: 0,
          posts: [],
        };
        setCurrentUser(profile);
      } else {
        const newProfile = {
          uid: user.uid,
          username: `@${user.email?.split("@")[0] || "user"}`,
          displayName: user.displayName || user.email?.split("@")[0] || "User",
          photoURL: avatarRara,
          bio: "Chat • Connect • Make Friends 💜",
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          onlineStatus: true,
        };
        await setDoc(userRef, newProfile);
        setCurrentUser({
          id: user.uid,
          name: newProfile.displayName,
          username: newProfile.username,
          avatar: newProfile.photoURL,
          bio: newProfile.bio,
          online: true,
          followers: 0,
          following: 0,
          friendsCount: 0,
          posts: [],
        });
      }
    } catch (err) {
      console.error("Error fetching Firestore user profile:", err);
    }
  }

  // Fetch real users from Firestore for Temukan / Discover & Friends
  useEffect(() => {
    if (!currentUser.id || currentUser.id === "me" || !isLoggedIn) return;

    async function fetchUsersAndFriends() {
      try {
        const q = query(collection(db, "users"));
        const snapshot = await getDocs(q);
        const usersList: UserProfile[] = [];
        snapshot.forEach((docSnap) => {
          const data = docSnap.data();
          if (data.uid && data.uid !== currentUser.id) {
            usersList.push({
              id: data.uid,
              name: data.displayName || "User",
              username: data.username || "@user",
              avatar: data.photoURL || avatarRara,
              bio: data.bio || "Chat • Connect • Make Friends 💜",
              online: data.onlineStatus || false,
              followers: 0,
              following: 0,
              friendsCount: 0,
              posts: [],
            });
          }
        });
        setSuggestedUsers(usersList);
      } catch (err: unknown) {
        const errObj = err as { code?: string | number; message?: string };
        if (errObj?.code !== 1 && !errObj?.message?.includes("CANCELLED")) {
          console.error("Error fetching users list:", err);
        }
      }
    }

    fetchUsersAndFriends();
  }, [currentUser.id, isLoggedIn]);

  // Real-time listener for friend requests
  useEffect(() => {
    if (!currentUser.id || currentUser.id === "me" || !isLoggedIn) return;

    const q = query(
      collection(db, "friendRequests"),
      where("receiverId", "==", currentUser.id),
      where("status", "==", "pending"),
    );

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const reqs: FriendRequest[] = [];
        snapshot.forEach((docSnap) => {
          const data = docSnap.data();
          reqs.push({
            id: docSnap.id,
            senderId: data.senderId,
            receiverId: data.receiverId,
            name: data.senderName || "Pengguna",
            username: data.senderUsername || "@user",
            avatar: data.senderAvatar || avatarRara,
            message: "Ingin menambahkan Anda sebagai teman",
            status: data.status,
          });
        });
        setFriendRequests(reqs);
      },
      (error: unknown) => {
        const err = error as { code?: string | number; message?: string };
        if (err?.code === "cancelled" || err?.message?.includes("CANCELLED") || err?.code === 1) {
          return;
        }
        console.warn("Friend requests listener notice:", error);
      },
    );

    return () => unsubscribe();
  }, [currentUser.id, isLoggedIn]);

  // Real-time listener for user's chats and groups
  useEffect(() => {
    if (!currentUser.id || currentUser.id === "me" || !isLoggedIn) return;

    const q = query(collection(db, "chats"), where("memberIds", "array-contains", currentUser.id));
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const liveChats: ChatItem[] = [];
        const liveGroups: ChatItem[] = [];

        snapshot.forEach((docSnap) => {
          const data = docSnap.data();
          const isGroup = data.isGroup || false;

          if (isGroup) {
            const groupItem: ChatItem = {
              id: docSnap.id,
              name: data.groupName || "Grup Tanpa Nama",
              avatar: data.groupAvatar || avatarRara,
              isGroup: true,
              verified: true,
              online: true,
              lastMessage: data.lastMessage || "Mulai percakapan grup...",
              time: data.updatedAt
                ? new Date(data.updatedAt.toDate?.() || Date.now())
                    .toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
                    .replace(":", ".")
                : "Baru saja",
              unreadCount: 0,
            };
            liveGroups.push(groupItem);
            liveChats.push(groupItem);
          } else {
            const otherUserId =
              (data.memberIds as string[]).find((id) => id !== currentUser.id) || "user";
            const otherName = data.participantNames?.[otherUserId] || "Chat User";
            const otherAvatar = data.participantAvatars?.[otherUserId] || avatarRara;

            liveChats.push({
              id: docSnap.id,
              name: otherName,
              avatar: otherAvatar,
              isGroup: false,
              verified: true,
              online: true,
              lastMessage: data.lastMessage || "Mulai percakapan...",
              time: data.updatedAt
                ? new Date(data.updatedAt.toDate?.() || Date.now())
                    .toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
                    .replace(":", ".")
                : "Baru saja",
              unreadCount: 0,
            });
          }
        });

        setChats(liveChats);
        setGroups(liveGroups);
      },
      (error: unknown) => {
        const err = error as { code?: string | number; message?: string };
        if (err?.code === "cancelled" || err?.message?.includes("CANCELLED") || err?.code === 1) {
          return;
        }
        console.warn("Chat listener permission notice:", error);
      },
    );

    return () => unsubscribe();
  }, [currentUser.id, isLoggedIn]);

  // Real-time listener for stories
  useEffect(() => {
    if (!isLoggedIn) return;

    const q = query(collection(db, "stories"));
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const now = new Date();
        const list: Story[] = [];
        snapshot.forEach((docSnap) => {
          const data = docSnap.data();
          if (new Date(data.expiresAt) > now) {
            list.push({
              id: docSnap.id,
              userId: data.userId,
              userName: data.userName,
              userAvatar: data.userAvatar,
              mediaUrl: data.mediaUrl,
              caption: data.caption,
              createdAt: data.createdAt,
              expiresAt: data.expiresAt,
            });
          }
        });
        setStories(list);
      },
      (error: unknown) => {
        const err = error as { code?: string | number; message?: string };
        if (err?.code === "cancelled" || err?.message?.includes("CANCELLED") || err?.code === 1) {
          return;
        }
        console.warn("Stories listener notice:", error);
      },
    );

    return () => unsubscribe();
  }, [isLoggedIn]);

  // Real-time listener for notifications
  useEffect(() => {
    if (!currentUser.id || currentUser.id === "me" || !isLoggedIn) return;

    const q = query(collection(db, "notifications"), where("userId", "==", currentUser.id));
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const notifs: AppNotification[] = [];
        snapshot.forEach((docSnap) => {
          const data = docSnap.data();
          notifs.push({
            id: docSnap.id,
            userId: data.userId,
            title: data.title,
            body: data.body,
            createdAt: data.createdAt?.toDate
              ? data.createdAt.toDate().toISOString()
              : new Date().toISOString(),
            read: data.read || false,
          });
        });
        setNotifications(notifs);
      },
      (error: unknown) => {
        const err = error as { code?: string | number; message?: string };
        if (err?.code === "cancelled" || err?.message?.includes("CANCELLED") || err?.code === 1) {
          return;
        }
        console.warn("Notifications listener notice:", error);
      },
    );

    return () => unsubscribe();
  }, [currentUser.id, isLoggedIn]);

  // Real-time listener for messages in selected chat
  useEffect(() => {
    if (!selectedChatId) return;

    const q = query(
      collection(db, "chats", selectedChatId, "messages"),
      orderBy("createdAt", "asc"),
    );
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const liveMessages: Message[] = [];
        snapshot.forEach((docSnap) => {
          const data = docSnap.data();
          const timeStr = data.createdAt?.toDate
            ? new Date(data.createdAt.toDate())
                .toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
                .replace(":", ".")
            : "Baru saja";
          liveMessages.push({
            id: docSnap.id,
            senderId: data.senderId === currentUser.id ? "me" : data.senderId,
            text: data.text,
            time: timeStr,
            status: data.status || "delivered",
          });
        });

        setMessagesMap((prev) => ({
          ...prev,
          [selectedChatId]: liveMessages,
        }));
      },
      (error: unknown) => {
        const err = error as { code?: string | number; message?: string };
        if (err?.code === "cancelled" || err?.message?.includes("CANCELLED") || err?.code === 1) {
          return;
        }
        console.warn("Messages listener permission notice:", error);
      },
    );

    return () => unsubscribe();
  }, [selectedChatId, currentUser.id]);

  async function sendMessage(chatId: string, text: string) {
    if (!text.trim()) return;
    try {
      const messagesRef = collection(db, "chats", chatId, "messages");
      await addDoc(messagesRef, {
        senderId: currentUser.id,
        text,
        createdAt: serverTimestamp(),
        status: "delivered",
      });

      const chatRef = doc(db, "chats", chatId);
      await updateDoc(chatRef, {
        lastMessage: text,
        updatedAt: serverTimestamp(),
      });
    } catch (err) {
      console.error("Error sending message to Firestore:", err);
    }
  }

  async function startChatWithUser(user: UserProfile) {
    if (!currentUser.id || currentUser.id === "me") return;
    const memberIds = [currentUser.id, user.id].sort();
    const chatId = memberIds.join("_");

    try {
      const chatRef = doc(db, "chats", chatId);
      const chatSnap = await getDoc(chatRef);

      if (!chatSnap.exists()) {
        await setDoc(chatRef, {
          memberIds,
          isGroup: false,
          participantNames: {
            [currentUser.id]: currentUser.name,
            [user.id]: user.name,
          },
          participantAvatars: {
            [currentUser.id]: currentUser.avatar,
            [user.id]: user.avatar,
          },
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
          lastMessage: "Memulai percakapan...",
        });
      }

      setSelectedChatId(chatId);
      setActiveTab("beranda");
      setViewedUserId(null);
    } catch (err) {
      console.error("Error starting chat:", err);
    }
  }

  async function createGroup(name: string, avatar: string, selectedMemberIds: string[]) {
    if (!name.trim() || !currentUser.id || currentUser.id === "me") return;
    const memberIds = Array.from(new Set([currentUser.id, ...selectedMemberIds]));

    try {
      const groupRef = doc(collection(db, "chats"));
      await setDoc(groupRef, {
        memberIds,
        isGroup: true,
        groupName: name.trim(),
        groupAvatar: avatar || avatarRara,
        adminIds: [currentUser.id],
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
        lastMessage: `Grup "${name}" dibuat`,
      });

      setSelectedChatId(groupRef.id);
      setActiveTab("beranda");
    } catch (err) {
      console.error("Error creating group:", err);
    }
  }

  async function updateGroup(chatId: string, name: string, avatar: string) {
    try {
      const chatRef = doc(db, "chats", chatId);
      await updateDoc(chatRef, {
        groupName: name,
        groupAvatar: avatar,
        updatedAt: serverTimestamp(),
      });
    } catch (err) {
      console.error("Error updating group:", err);
    }
  }

  async function deleteGroup(chatId: string) {
    try {
      const chatRef = doc(db, "chats", chatId);
      await deleteDoc(chatRef);
      if (selectedChatId === chatId) {
        setSelectedChatId(null);
      }
    } catch (err) {
      console.error("Error deleting group:", err);
    }
  }

  async function leaveGroup(chatId: string) {
    try {
      const chatRef = doc(db, "chats", chatId);
      const snap = await getDoc(chatRef);
      if (snap.exists()) {
        const data = snap.data();
        const currentMembers = (data.memberIds as string[]) || [];
        const newMembers = currentMembers.filter((id) => id !== currentUser.id);
        await updateDoc(chatRef, {
          memberIds: newMembers,
          updatedAt: serverTimestamp(),
        });
      }
      if (selectedChatId === chatId) {
        setSelectedChatId(null);
      }
    } catch (err) {
      console.error("Error leaving group:", err);
    }
  }

  async function sendRequest(targetUser: UserProfile) {
    if (!currentUser.id || currentUser.id === "me") return;
    try {
      const reqId = `${currentUser.id}_${targetUser.id}`;
      const reqRef = doc(db, "friendRequests", reqId);
      await setDoc(reqRef, {
        senderId: currentUser.id,
        receiverId: targetUser.id,
        senderName: currentUser.name,
        senderUsername: currentUser.username,
        senderAvatar: currentUser.avatar,
        status: "pending",
        createdAt: serverTimestamp(),
      });

      const notifRef = collection(db, "notifications");
      await addDoc(notifRef, {
        userId: targetUser.id,
        title: "Permintaan Pertemanan Baru",
        body: `${currentUser.name} ingin berteman dengan Anda.`,
        createdAt: serverTimestamp(),
        read: false,
      });

      alert("Permintaan pertemanan berhasil dikirim!");
    } catch (err) {
      console.error("Error sending friend request:", err);
    }
  }

  async function acceptRequest(reqId: string, senderId: string) {
    try {
      const reqRef = doc(db, "friendRequests", reqId);
      await updateDoc(reqRef, { status: "accepted" });

      const friendDocId1 = `${currentUser.id}_${senderId}`;
      const friendRef1 = doc(db, "friends", friendDocId1);
      await setDoc(friendRef1, {
        userId: currentUser.id,
        friendId: senderId,
        createdAt: serverTimestamp(),
      });

      setFriendRequests((prev) => prev.filter((r) => r.id !== reqId));
      alert("Permintaan pertemanan diterima!");
    } catch (err) {
      console.error("Error accepting request:", err);
    }
  }

  async function rejectRequest(reqId: string) {
    try {
      const reqRef = doc(db, "friendRequests", reqId);
      await updateDoc(reqRef, { status: "rejected" });
      setFriendRequests((prev) => prev.filter((r) => r.id !== reqId));
    } catch (err) {
      console.error("Error rejecting request:", err);
    }
  }

  async function createStory(mediaUrl: string, caption: string) {
    if (!currentUser.id || currentUser.id === "me") return;
    try {
      const storiesRef = collection(db, "stories");
      const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();
      await addDoc(storiesRef, {
        userId: currentUser.id,
        userName: currentUser.name,
        userAvatar: currentUser.avatar,
        mediaUrl: mediaUrl || currentUser.avatar,
        caption: caption || "",
        createdAt: new Date().toISOString(),
        expiresAt,
      });
      alert("Status / Story berhasil dibagikan!");
    } catch (err) {
      console.error("Error creating story:", err);
    }
  }

  async function deleteStory(storyId: string) {
    try {
      await deleteDoc(doc(db, "stories", storyId));
    } catch (err) {
      console.error("Error deleting story:", err);
    }
  }

  async function login(
    email: string,
    password: string,
  ): Promise<{ success: boolean; error?: string }> {
    setAuthLoading(true);
    setAuthError(null);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      setAuthLoading(false);
      return { success: true };
    } catch (err: unknown) {
      const errObj = err as { message?: string };
      const msg = errObj.message || "Gagal masuk. Periksa kembali email dan password Anda.";
      setAuthError(msg);
      setAuthLoading(false);
      return { success: false, error: msg };
    }
  }

  async function register(
    email: string,
    password: string,
    name: string,
    username: string,
  ): Promise<{ success: boolean; error?: string }> {
    setAuthLoading(true);
    setAuthError(null);
    try {
      const cred = await createUserWithEmailAndPassword(auth, email, password);
      const user = cred.user;
      const formattedUsername = username.startsWith("@") ? username : `@${username}`;

      const userRef = doc(db, "users", user.uid);
      await setDoc(userRef, {
        uid: user.uid,
        username: formattedUsername,
        displayName: name,
        photoURL: avatarRara,
        bio: "Chat • Connect • Make Friends 💜",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        onlineStatus: true,
      });

      setAuthLoading(false);
      return { success: true };
    } catch (err: unknown) {
      const errObj = err as { message?: string };
      const msg = errObj.message || "Gagal mendaftarkan akun. Email mungkin sudah terdaftar.";
      setAuthError(msg);
      setAuthLoading(false);
      return { success: false, error: msg };
    }
  }

  async function logout() {
    try {
      await signOut(auth);
      setIsLoggedIn(false);
    } catch (err) {
      console.error("Logout error:", err);
    }
  }

  async function deleteAccount() {
    try {
      const user = auth.currentUser;
      if (user) {
        await deleteDoc(doc(db, "users", user.uid));
        await deleteUser(user);
        setIsLoggedIn(false);
      }
    } catch (err) {
      console.error("Delete account error:", err);
      alert("Gagal menghapus akun. Silakan login ulang lalu coba lagi.");
    }
  }

  async function updateCurrentUser(updates: Partial<UserProfile>) {
    const updated = { ...currentUser, ...updates };
    setCurrentUser(updated);

    if (currentUser.id && currentUser.id !== "me") {
      try {
        const userRef = doc(db, "users", currentUser.id);
        await updateDoc(userRef, {
          displayName: updated.name,
          username: updated.username,
          bio: updated.bio,
          photoURL: updated.avatar,
          updatedAt: new Date().toISOString(),
        });
      } catch (err) {
        console.error("Error updating profile in Firestore:", err);
      }
    }
  }

  function blockUser(id: string) {
    setBlockedUserIds((prev) => [...prev, id]);
  }

  function unblockUser(id: string) {
    setBlockedUserIds((prev) => prev.filter((uid) => uid !== id));
  }

  return (
    <AppContext.Provider
      value={{
        activeTab,
        setActiveTab,
        selectedChatId,
        setSelectedChatId,
        viewedUserId,
        setViewedUserId,
        chats,
        groups,
        messagesMap,
        sendMessage,
        startChatWithUser,
        createGroup,
        updateGroup,
        deleteGroup,
        leaveGroup,
        friendRequests,
        sendRequest,
        acceptRequest,
        rejectRequest,
        suggestedUsers,
        friendsList,
        stories,
        createStory,
        deleteStory,
        blockedUserIds,
        blockUser,
        unblockUser,
        currentUser,
        updateCurrentUser,
        isLoggedIn,
        login,
        register,
        logout,
        deleteAccount,
        authLoading,
        authError,
        showSplash,
        setShowSplash,
        notifications,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within AppProvider");
  }
  return context;
}
