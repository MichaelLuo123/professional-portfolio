import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import Markdown from "react-markdown";

interface Props {
  title: string;
  href?: string;
  description: string;
  dates: string;
  tags: readonly string[];
  link?: string;
}

export function ProjectCard({ title, href, description, dates, tags }: Props) {
  return (
    <Card>
      <CardHeader className="flex flex-col gap-2">
        <CardTitle className="text-lg font-bold">
          {href ? (
            <Link href={href} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
              {title}
            </Link>
          ) : (
            title
          )}
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-1">
        <Markdown className="prose prose-sm dark:prose-invert max-w-none">
          {description}
        </Markdown>
      </CardContent>
      <CardFooter className="flex flex-wrap gap-2">
        {tags?.map((tag) => (
          <Badge key={tag}>{tag}</Badge>
        ))}
      </CardFooter>
    </Card>
  );
}
