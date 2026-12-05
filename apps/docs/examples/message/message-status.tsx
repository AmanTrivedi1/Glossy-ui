import { LoaderCircle } from "lucide-react";
import {
  Avatar,
  AvatarFallback,
  Marker,
  MarkerContent,
  MarkerIcon,
  Message,
  MessageAvatar,
  MessageContent,
  MessageHeader,
} from "@glossy-ui/react";

export function MessageStatus() {
  return (
    <Message>
      <MessageAvatar>
        <Avatar aria-hidden="true" size="sm">
          <AvatarFallback>AI</AvatarFallback>
        </Avatar>
      </MessageAvatar>
      <MessageContent>
        <MessageHeader>Assistant</MessageHeader>
        <Marker role="status">
          <MarkerIcon>
            <LoaderCircle className="animate-spin motion-reduce:animate-none" />
          </MarkerIcon>
          <MarkerContent>Assistant is preparing a response...</MarkerContent>
        </Marker>
      </MessageContent>
    </Message>
  );
}
