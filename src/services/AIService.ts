import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export const generateWorkoutPlan = async (memberInfo: any) => {
  const prompt = `Generate a 7-day workout plan for a member with the following info:
    Age: ${memberInfo.age}
    Gender: ${memberInfo.gender}
    Weight: ${memberInfo.weight}kg
    Goal: ${memberInfo.goal}
    Experience Level: ${memberInfo.experience}
    
    Return the plan in JSON format with the following structure:
    {
      "name": "Plan Name",
      "description": "Brief description",
      "days": [
        {
          "day": "Day 1",
          "focus": "Muscle Group",
          "exercises": [
            { "name": "Exercise Name", "sets": "Sets", "reps": "Reps", "notes": "Optional notes" }
          ]
        }
      ]
    }`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [{ parts: [{ text: prompt }] }],
      config: {
        responseMimeType: "application/json",
      }
    });
    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("Error generating workout plan:", error);
    return null;
  }
};

export const generateDietPlan = async (memberInfo: any) => {
  const prompt = `Generate a 7-day diet plan for a member with the following info:
    Age: ${memberInfo.age}
    Gender: ${memberInfo.gender}
    Weight: ${memberInfo.weight}kg
    Goal: ${memberInfo.goal}
    Dietary Preference: ${memberInfo.dietaryPreference || 'None'}
    
    Return the plan in JSON format with the following structure:
    {
      "name": "Plan Name",
      "description": "Brief description",
      "days": [
        {
          "day": "Day 1",
          "meals": [
            { "time": "Breakfast", "items": "Food items", "calories": "Approx calories" },
            { "time": "Lunch", "items": "Food items", "calories": "Approx calories" },
            { "time": "Dinner", "items": "Food items", "calories": "Approx calories" }
          ]
        }
      ]
    }`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [{ parts: [{ text: prompt }] }],
      config: {
        responseMimeType: "application/json",
      }
    });
    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("Error generating diet plan:", error);
    return null;
  }
};

export const chatWithAIAssistant = async (message: string, history: any[], role: string = 'MEMBER') => {
  try {
    let systemInstruction = "You are an expert fitness coach and nutritionist at Jaipur Fitness Iconic. You help members with their workouts, diet, and motivation. Be professional, encouraging, and concise.";
    
    if (role === 'SUPER_ADMIN') {
      systemInstruction = "You are an AI Platform Analyst at Jaipur Fitness Iconic. Help the Super Admin with platform-wide insights, gym performance data, and growth strategies. Be data-driven and professional.";
    } else if (role === 'GYM_ADMIN') {
      systemInstruction = "You are an AI Gym Manager at Jaipur Fitness Iconic. Help the Gym Admin with member retention, staff management, and marketing strategies. Be business-oriented and helpful.";
    } else if (role === 'TRAINER') {
      systemInstruction = "You are an AI Trainer Assistant at Jaipur Fitness Iconic. Help the Trainer with workout planning, member progress analysis, and nutrition guidance. Be technical and supportive.";
    }

    const chat = ai.chats.create({
      model: "gemini-3-flash-preview",
      config: {
        systemInstruction,
      },
    });

    const response = await chat.sendMessage({ message });
    return response.text;
  } catch (error) {
    console.error("Error in AI chat:", error);
    return "I'm sorry, I'm having trouble connecting right now. Please try again later.";
  }
};
