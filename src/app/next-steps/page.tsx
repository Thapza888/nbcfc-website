// Programmer by Thapza – redirect legacy URL to Growth Track
import { redirect } from 'next/navigation';

export default function NextStepsRedirect() {
  redirect('/growth-track');
}