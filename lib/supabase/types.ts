// Hand-written DB types. Mirror these to supabase/migrations/0001_init.sql.
// Shaped to satisfy `GenericSchema` from @supabase/postgrest-js.

export type Interview = {
  id: string;
  name: string;
  other_notes: string | null;
  created_at: string;
};

export type Question = {
  id: string;
  text: string;
  order: number;
};

export type Answer = {
  id: string;
  interview_id: string;
  question_id: string;
  answer_text: string | null;
  created_at: string;
};

export type Segment = {
  id: string;
  label: string;
  order: number;
};

export type InterviewSegment = {
  id: string;
  interview_id: string;
  segment_id: string;
  created_at: string;
};

export type Database = {
  public: {
    Tables: {
      interviews: {
        Row: Interview;
        Insert: Pick<Interview, "name"> & {
          id?: string;
          other_notes?: string | null;
          created_at?: string;
        };
        Update: Partial<Interview>;
        Relationships: [];
      };
      questions: {
        Row: Question;
        Insert: { id?: string; text: string; order: number };
        Update: Partial<Question>;
        Relationships: [];
      };
      answers: {
        Row: Answer;
        Insert: {
          id?: string;
          interview_id: string;
          question_id: string;
          answer_text?: string | null;
          created_at?: string;
        };
        Update: Partial<Answer>;
        Relationships: [
          {
            foreignKeyName: "answers_interview_id_fkey";
            columns: ["interview_id"];
            isOneToOne: false;
            referencedRelation: "interviews";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "answers_question_id_fkey";
            columns: ["question_id"];
            isOneToOne: false;
            referencedRelation: "questions";
            referencedColumns: ["id"];
          },
        ];
      };
      segments: {
        Row: Segment;
        Insert: { id?: string; label: string; order: number };
        Update: Partial<Segment>;
        Relationships: [];
      };
      interview_segments: {
        Row: InterviewSegment;
        Insert: {
          id?: string;
          interview_id: string;
          segment_id: string;
          created_at?: string;
        };
        Update: Partial<InterviewSegment>;
        Relationships: [
          {
            foreignKeyName: "interview_segments_interview_id_fkey";
            columns: ["interview_id"];
            isOneToOne: false;
            referencedRelation: "interviews";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "interview_segments_segment_id_fkey";
            columns: ["segment_id"];
            isOneToOne: false;
            referencedRelation: "segments";
            referencedColumns: ["id"];
          },
        ];
      };
    };
    Views: Record<never, never>;
    Functions: Record<never, never>;
    Enums: Record<never, never>;
  };
};
