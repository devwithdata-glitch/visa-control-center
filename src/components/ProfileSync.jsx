import { useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useVisaFlow } from '../context/VisaFlowContext';
import { supabase } from '../lib/supabase';

// Sits in the tree and syncs Supabase user_profiles → VisaFlowContext on login
export default function ProfileSync() {
  const { user } = useAuth();
  const { updateFlowData } = useVisaFlow();

  useEffect(() => {
    if (!user) return;
    supabase
      .from('user_profiles')
      .select('*')
      .eq('id', user.id)
      .single()
      .then(({ data }) => {
        if (!data) return;
        const mapped = {};
        if (data.goal)            mapped.goal          = data.goal;
        if (data.qualification)   mapped.qualification = data.qualification;
        if (data.gpa)             mapped.gpa           = data.gpa;
        if (data.field_of_study)  mapped.fieldOfStudy  = data.field_of_study;
        if (data.english_score)   mapped.englishScore  = data.english_score;
        if (data.budget)          mapped.budget        = data.budget;
        if (data.experience)      mapped.experience    = data.experience;
        if (data.domain)          mapped.domain        = data.domain;
        if (data.has_job_offer)   mapped.hasJobOffer   = data.has_job_offer;
        if (data.age)             mapped.age           = data.age;
        if (data.education)       mapped.education     = data.education;
        if (data.french_language) mapped.frenchLanguage = data.french_language;
        if (data.has_pnp)         mapped.hasPNP        = data.has_pnp;
        if (Object.keys(mapped).length > 0) updateFlowData(mapped);
      });
  }, [user?.id]);

  return null;
}
