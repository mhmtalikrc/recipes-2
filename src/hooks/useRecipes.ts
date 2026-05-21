import { api } from '../api/api';
import { Recipe } from '../types/recipe';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

const QUERY_KEY = 'tarifler';

export const useRecipes = () => {
  return useQuery({
    queryKey: [QUERY_KEY],
    queryFn: () => api.get<Recipe[]>('/recipes').then((res) => res.data),
  });
};

export const useRecipe = (id: string) => {
  return useQuery({
    queryKey: [QUERY_KEY, id],
    queryFn: () => api.get<Recipe>(`/recipes/${id}`).then((res) => res.data),
    enabled: !!id,
  });
};

export const useAddRecipe = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (recipe: Recipe) =>
      api.post('/recipes', recipe).then((res) => res.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEY] });
    },
  });
};

export const useUpdateRecipe = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (recipe: Recipe) =>
      api.put(`/recipes/${recipe.id}`, recipe).then((res) => res.data),
    onSuccess: (recipe: Recipe) => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEY] });
      queryClient.invalidateQueries({ queryKey: [QUERY_KEY, recipe.id] });
    },
  });
};

export const useDeleteRecipe = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) =>
      api.delete(`/recipes/${id}`).then((res) => res.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEY] });
    },
  });
};
